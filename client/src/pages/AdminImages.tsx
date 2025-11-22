import { useState, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Loader2, Upload, Star, Eye, EyeOff, Trash2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function AdminImages() {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadData, setUploadData] = useState({ title: '', description: '', collectionId: '', showExif: false });
  const [exifWarning, setExifWarning] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const utils = trpc.useUtils();
  const { data: images, isLoading } = trpc.images.list.useQuery({ collectionId: undefined });
  const { data: collections } = trpc.collections.listAll.useQuery();

  const uploadMutation = trpc.images.upload.useMutation({
    onSuccess: () => {
      utils.images.list.invalidate();
      setIsUploadOpen(false);
      setSelectedFile(null);
      setPreviewUrl(null);
      setUploadData({ title: '', description: '', collectionId: '', showExif: false });
      setExifWarning(null);
      toast.success("Imagem enviada com sucesso!");
    },
    onError: (error) => {
      toast.error(`Erro ao enviar imagem: ${error.message}`);
    },
  });

  const updateMutation = trpc.images.update.useMutation({
    onSuccess: () => {
      utils.images.list.invalidate();
      toast.success("Imagem atualizada!");
    },
    onError: (error) => {
      toast.error(`Erro: ${error.message}`);
    },
  });

  const deleteMutation = trpc.images.delete.useMutation({
    onSuccess: () => {
      utils.images.list.invalidate();
      toast.success("Imagem deletada!");
    },
    onError: (error) => {
      toast.error(`Erro: ${error.message}`);
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !previewUrl) {
      toast.error("Selecione uma imagem");
      return;
    }

    uploadMutation.mutate({
      fileData: previewUrl,
      fileName: selectedFile.name,
      title: uploadData.title || selectedFile.name,
      description: uploadData.description,
      collectionId: uploadData.collectionId ? parseInt(uploadData.collectionId) : undefined,
      showExif: uploadData.showExif,
    });
  };

  const handleToggleFeatured = (id: number, current: number) => {
    updateMutation.mutate({ id, data: { isFeatured: current === 1 ? 0 : 1 } });
  };

  const handleToggleVisible = (id: number, current: number) => {
    updateMutation.mutate({ id, data: { isVisible: current === 1 ? 0 : 1 } });
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta imagem?")) {
      deleteMutation.mutate({ id });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Gerenciar Imagens</h1>
          <p className="text-muted-foreground mt-2">Upload e organização de fotografias</p>
        </div>
        <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="w-4 h-4 mr-2" />
              Upload de Imagem
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload de Nova Imagem</DialogTitle>
              <DialogDescription>Adicione uma fotografia ao seu portfólio</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Arquivo de Imagem</Label>
                <Input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="cursor-pointer"
                />
                {previewUrl && (
                  <div className="mt-4">
                    <img src={previewUrl} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
                  </div>
                )}
              </div>
              <div>
                <Label htmlFor="title">Título</Label>
                <Input
                  id="title"
                  value={uploadData.title}
                  onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                  placeholder="Título da fotografia"
                />
              </div>
              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={uploadData.description}
                  onChange={(e) => setUploadData({ ...uploadData, description: e.target.value })}
                  placeholder="Descreva a fotografia..."
                />
              </div>
              <div>
                <Label htmlFor="collection">Coleção</Label>
                <Select value={uploadData.collectionId} onValueChange={(value) => setUploadData({ ...uploadData, collectionId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma coleção (opcional)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Sem coleção</SelectItem>
                    {collections?.map((col) => (
                      <SelectItem key={col.id} value={col.id.toString()}>
                        {col.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2 p-4 bg-muted rounded-lg">
                <input
                  type="checkbox"
                  id="showExif"
                  checked={uploadData.showExif}
                  onChange={(e) => setUploadData({ ...uploadData, showExif: e.target.checked })}
                  className="w-4 h-4 cursor-pointer"
                />
                <Label htmlFor="showExif" className="cursor-pointer font-normal">
                  Exibir dados técnicos da câmera (EXIF)
                </Label>
              </div>
              {exifWarning && (
                <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">{exifWarning}</p>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Cancelar</Button>
              <Button onClick={handleUpload} disabled={uploadMutation.isPending || !selectedFile}>
                {uploadMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Upload
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images && images.length === 0 && (
          <Card className="col-span-full">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Nenhuma imagem enviada ainda. Clique em "Upload de Imagem" para começar.</p>
            </CardContent>
          </Card>
        )}
        {images?.map((image) => (
          <Card key={image.id} className="overflow-hidden">
            <div className="relative aspect-square">
              <img src={image.imageUrl} alt={image.title || ""} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 flex gap-2">
                <Button
                  size="icon"
                  variant={image.isFeatured === 1 ? "default" : "secondary"}
                  className="h-8 w-8"
                  onClick={() => handleToggleFeatured(image.id, image.isFeatured)}
                >
                  <Star className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant={image.isVisible === 1 ? "default" : "secondary"}
                  className="h-8 w-8"
                  onClick={() => handleToggleVisible(image.id, image.isVisible)}
                >
                  {image.isVisible === 1 ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold truncate">{image.title || "Sem título"}</h3>
              {image.description && (
                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{image.description}</p>
              )}
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-muted-foreground">
                  {new Date(image.createdAt).toLocaleDateString('pt-BR')}
                </span>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(image.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
