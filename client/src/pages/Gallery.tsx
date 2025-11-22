import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Loader2, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { APP_TITLE } from "@/const";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function Gallery() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1]);
  const collectionSlug = searchParams.get('collection');
  
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCollectionId, setSelectedCollectionId] = useState<number | undefined>(undefined);

  const { data: collections } = trpc.collections.list.useQuery();
  const { data: images, isLoading } = trpc.images.list.useQuery({ collectionId: selectedCollectionId });

  const filteredImages = images?.filter((img) => img.isVisible === 1) || [];
  const currentImage = selectedImage !== null ? filteredImages.find((img) => img.id === selectedImage) : null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="text-2xl font-light tracking-wider">{APP_TITLE}</a>
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/gallery">
              <a className="text-sm uppercase tracking-wider text-primary">Galeria</a>
            </Link>
            <Link href="/about">
              <a className="text-sm uppercase tracking-wider hover:text-primary transition-colors">Sobre</a>
            </Link>
            <Link href="/contact">
              <a className="text-sm uppercase tracking-wider hover:text-primary transition-colors">Contato</a>
            </Link>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-6">
        <div className="container mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-light tracking-wider mb-6">Galeria</h1>
            
            {/* Collection Filter */}
            <div className="flex flex-wrap gap-3">
              <Button
                variant={selectedCollectionId === undefined ? "default" : "outline"}
                onClick={() => setSelectedCollectionId(undefined)}
                className={selectedCollectionId === undefined ? "" : "border-white/30 bg-transparent hover:bg-white hover:text-black"}
              >
                Todas
              </Button>
              {collections?.map((collection) => (
                <Button
                  key={collection.id}
                  variant={selectedCollectionId === collection.id ? "default" : "outline"}
                  onClick={() => setSelectedCollectionId(collection.id)}
                  className={selectedCollectionId === collection.id ? "" : "border-white/30 bg-transparent hover:bg-white hover:text-black"}
                >
                  {collection.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Gallery Grid */}
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image) => (
                <div
                  key={image.id}
                  className="group relative aspect-square overflow-hidden bg-gray-900 cursor-pointer"
                  onClick={() => setSelectedImage(image.id)}
                >
                  <img
                    src={image.imageUrl}
                    alt={image.title || ""}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onContextMenu={(e) => e.preventDefault()}
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center px-6">
                      {image.title && (
                        <h3 className="text-xl font-light tracking-wide mb-2">{image.title}</h3>
                      )}
                      {image.description && (
                        <p className="text-sm text-gray-300 line-clamp-3">{image.description}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-400">Nenhuma imagem disponível nesta coleção.</p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={selectedImage !== null} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-7xl w-full bg-black/95 border-white/10 p-0">
          {currentImage && (
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>
              <div className="flex flex-col items-center p-8">
                <img
                  src={currentImage.imageUrl}
                  alt={currentImage.title || ""}
                  className="max-h-[80vh] w-auto object-contain"
                  onContextMenu={(e) => e.preventDefault()}
                />
                {(currentImage.title || currentImage.description) && (
                  <div className="mt-6 text-center max-w-2xl">
                    {currentImage.title && (
                      <h3 className="text-2xl font-light tracking-wide mb-2 text-white">
                        {currentImage.title}
                      </h3>
                    )}
                    {currentImage.description && (
                      <p className="text-gray-300">{currentImage.description}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="container mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {APP_TITLE}. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
