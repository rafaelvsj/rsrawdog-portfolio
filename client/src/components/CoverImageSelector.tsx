import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface CoverImageSelectorProps {
  collectionId: number;
  currentCoverUrl: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CoverImageSelector({ collectionId, currentCoverUrl, isOpen, onClose }: CoverImageSelectorProps) {
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(currentCoverUrl);
  
  const utils = trpc.useUtils();
  const { data: images, isLoading } = trpc.images.list.useQuery({ collectionId });
  
  const updateMutation = trpc.collections.update.useMutation({
    onSuccess: () => {
      utils.collections.listAll.invalidate();
      toast.success("Foto de capa atualizada!");
      onClose();
    },
    onError: (error) => {
      toast.error(`Erro ao atualizar capa: ${error.message}`);
    },
  });

  const handleSave = () => {
    if (!selectedImageUrl) {
      toast.error("Selecione uma foto para a capa");
      return;
    }
    updateMutation.mutate({
      id: collectionId,
      data: { coverImageUrl: selectedImageUrl }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Selecionar Foto de Capa</DialogTitle>
          <DialogDescription>
            Escolha uma foto para ser a capa desta coleção
          </DialogDescription>
        </DialogHeader>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        {!isLoading && images && images.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">
            <p>Nenhuma foto nesta coleção ainda.</p>
            <p className="text-sm mt-2">Adicione fotos primeiro para selecionar uma capa.</p>
          </div>
        )}

        {!isLoading && images && images.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4">
            {images.map((image: any) => (
              <button
                key={image.id}
                onClick={() => setSelectedImageUrl(image.url)}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
                  selectedImageUrl === image.url
                    ? 'border-primary ring-2 ring-primary ring-offset-2'
                    : 'border-transparent hover:border-primary/50'
                }`}
              >
                <img
                  src={image.url}
                  alt={image.title || 'Foto'}
                  className="w-full h-full object-cover"
                />
                {selectedImageUrl === image.url && (
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                    <div className="bg-primary text-primary-foreground rounded-full p-2">
                      <Check className="w-6 h-6" />
                    </div>
                  </div>
                )}
                {image.title && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-2 truncate">
                    {image.title}
                  </div>
                )}
              </button>
            ))}
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSave} 
            disabled={updateMutation.isPending || !selectedImageUrl}
          >
            {updateMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Salvar Capa
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
