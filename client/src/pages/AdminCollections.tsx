import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Loader2, Plus, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { slugify } from "@/lib/slugify";
import { CoverImageSelector } from "@/components/CoverImageSelector";

export default function AdminCollections() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", slug: "", description: "", coverImageUrl: "" });
  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);
  const [coverSelectorOpen, setCoverSelectorOpen] = useState(false);
  const [selectedCollectionForCover, setSelectedCollectionForCover] = useState<{ id: number; coverUrl: string | null } | null>(null);

  // Auto-gera slug quando o nome muda (apenas se slug não foi editado manualmente)
  const handleNameChange = (name: string) => {
    setFormData(prev => ({
      ...prev,
      name,
      slug: isSlugManuallyEdited ? prev.slug : slugify(name)
    }));
  };

  // Marca que o slug foi editado manualmente
  const handleSlugChange = (slug: string) => {
    setIsSlugManuallyEdited(true);
    setFormData(prev => ({ ...prev, slug: slugify(slug) }));
  };

  const utils = trpc.useUtils();
  const { data: collections, isLoading } = trpc.collections.listAll.useQuery();
  
  const createMutation = trpc.collections.create.useMutation({
    onSuccess: () => {
      utils.collections.listAll.invalidate();
      setIsCreateOpen(false);
      setFormData({ name: "", slug: "", description: "", coverImageUrl: "" });
      setIsSlugManuallyEdited(false);
      toast.success("Coleção criada com sucesso!");
    },
    onError: (error) => {
      toast.error(`Erro ao criar coleção: ${error.message}`);
    },
  });

  const updateMutation = trpc.collections.update.useMutation({
    onSuccess: () => {
      utils.collections.listAll.invalidate();
      setEditingId(null);
      toast.success("Coleção atualizada com sucesso!");
    },
    onError: (error) => {
      toast.error(`Erro ao atualizar coleção: ${error.message}`);
    },
  });

  const deleteMutation = trpc.collections.delete.useMutation({
    onSuccess: () => {
      utils.collections.listAll.invalidate();
      toast.success("Coleção deletada com sucesso!");
    },
    onError: (error) => {
      toast.error(`Erro ao deletar coleção: ${error.message}`);
    },
  });

  const handleCreate = () => {
    if (!formData.name || !formData.slug) {
      toast.error("Nome e slug são obrigatórios");
      return;
    }
    createMutation.mutate(formData);
  };

  const handleToggleVisibility = (id: number, currentValue: number) => {
    updateMutation.mutate({ id, data: { isVisible: currentValue === 1 ? 0 : 1 } });
  };

  const handleDelete = (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta coleção?")) {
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
          <h1 className="text-3xl font-bold">Gerenciar Coleções</h1>
          <p className="text-muted-foreground mt-2">Organize suas fotografias em coleções temáticas</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nova Coleção
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar Nova Coleção</DialogTitle>
              <DialogDescription>Adicione uma nova coleção temática ao seu portfólio</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nome *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="Ex: Paisagens"
                />
              </div>
              <div>
                <Label htmlFor="slug">Slug (URL) *</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => handleSlugChange(e.target.value)}
                  placeholder="Gerado automaticamente..."
                  className="font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  URL: /gallery?collection={formData.slug || 'slug-da-colecao'}
                </p>
              </div>
              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva esta coleção..."
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancelar</Button>
              <Button onClick={handleCreate} disabled={createMutation.isPending}>
                {createMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Criar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {collections && collections.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Nenhuma coleção criada ainda. Clique em "Nova Coleção" para começar.</p>
            </CardContent>
          </Card>
        )}
        {collections?.map((collection) => (
          <Card key={collection.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{collection.name}</CardTitle>
                  <CardDescription>/{collection.slug}</CardDescription>
                  {collection.description && (
                    <p className="text-sm text-muted-foreground mt-2">{collection.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`visible-${collection.id}`} className="text-sm">Visível</Label>
                    <Switch
                      id={`visible-${collection.id}`}
                      checked={collection.isVisible === 1}
                      onCheckedChange={() => handleToggleVisibility(collection.id, collection.isVisible)}
                    />
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => {
                      setSelectedCollectionForCover({ id: collection.id, coverUrl: collection.coverImageUrl });
                      setCoverSelectorOpen(true);
                    }}
                    title="Selecionar foto de capa"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(collection.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Seletor de Foto de Capa */}
      {selectedCollectionForCover && (
        <CoverImageSelector
          collectionId={selectedCollectionForCover.id}
          currentCoverUrl={selectedCollectionForCover.coverUrl}
          isOpen={coverSelectorOpen}
          onClose={() => {
            setCoverSelectorOpen(false);
            setSelectedCollectionForCover(null);
          }}
        />
      )}
    </div>
  );
}
