import sharp from 'sharp';
import exifr from 'exifr';

export interface ExifData {
  camera?: string;
  lens?: string;
  focalLength?: string;
  aperture?: string;
  shutterSpeed?: string;
  iso?: string;
}

export interface ProcessedImage {
  original: Buffer;
  medium: Buffer;
  thumbnail: Buffer;
  exif: ExifData | null;
  width: number;
  height: number;
}

/**
 * Extrai metadados EXIF de uma imagem
 */
export async function extractExif(buffer: Buffer): Promise<ExifData | null> {
  try {
    const exif = await exifr.parse(buffer);

    if (!exif) return null;

    // Formatar dados EXIF de forma legível
    const camera = exif.Make && exif.Model 
      ? `${exif.Make} ${exif.Model}`.trim()
      : exif.Model || undefined;

    const lens = exif.LensModel || exif.LensMake || undefined;

    const focalLength = exif.FocalLength 
      ? `${Math.round(exif.FocalLength)}mm`
      : undefined;

    const aperture = exif.FNumber 
      ? `f/${exif.FNumber}`
      : exif.ApertureValue 
        ? `f/${Math.round(exif.ApertureValue * 10) / 10}`
        : undefined;

    const shutterSpeed = exif.ExposureTime 
      ? exif.ExposureTime < 1
        ? `1/${Math.round(1 / exif.ExposureTime)}s`
        : `${exif.ExposureTime}s`
      : undefined;

    const iso = exif.ISO || exif.ISOSpeedRatings 
      ? `ISO ${exif.ISO || exif.ISOSpeedRatings}`
      : undefined;

    // Retorna null se nenhum dado foi extraído
    if (!camera && !lens && !focalLength && !aperture && !shutterSpeed && !iso) {
      return null;
    }

    return {
      camera,
      lens,
      focalLength,
      aperture,
      shutterSpeed,
      iso,
    };
  } catch (error) {
    console.warn('Erro ao extrair EXIF:', error);
    return null;
  }
}

/**
 * Processa imagem gerando múltiplas versões otimizadas
 */
export async function processImage(buffer: Buffer): Promise<ProcessedImage> {
  const image = sharp(buffer);
  const metadata = await image.metadata();

  // Gerar versão original otimizada (qualidade 90%, max 3000px)
  const original = await image
    .resize(3000, 3000, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({ quality: 90, progressive: true })
    .toBuffer();

  // Gerar versão média (1200px largura, qualidade 85%)
  const medium = await sharp(buffer)
    .resize(1200, 1200, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({ quality: 85, progressive: true })
    .toBuffer();

  // Gerar thumbnail (400px, qualidade 80%)
  const thumbnail = await sharp(buffer)
    .resize(400, 400, {
      fit: 'cover',
      position: 'center',
    })
    .jpeg({ quality: 80, progressive: true })
    .toBuffer();

  // Extrair EXIF
  const exif = await extractExif(buffer);

  return {
    original,
    medium,
    thumbnail,
    exif,
    width: metadata.width || 0,
    height: metadata.height || 0,
  };
}
