import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    about_title: "",
    about_bio: "",
    contact_email: "",
    instagram_url: "",
    facebook_url: "",
    twitter_url: "",
  });

  const { data: settingsData, isLoading } = trpc.settings.get.useQuery();
  const updateMutation = trpc.settings.update.useMutation({
    onSuccess: () => {
      toast.success("Configurações salvas com sucesso!");
    },
    onError: (error) => {
      toast.error(`Erro ao salvar: ${error.message}`);
    },
  });

  useEffect(() => {
    if (settingsData) {
      setSettings({
        about_title: settingsData.about_title || "",
        about_bio: settingsData.about_bio || "",
        contact_email: settingsData.contact_email || "",
        instagram_url: settingsData.instagram_url || "",
        facebook_url: settingsData.facebook_url || "",
        twitter_url: settingsData.twitter_url || "",
      });
    }
  }, [settingsData]);

  const handleSave = async (key: string, value: string) => {
    await updateMutation.mutateAsync({ key, value });
  };

  const handleSaveAll = async () => {
    for (const [key, value] of Object.entries(settings)) {
      await handleSave(key, value);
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
    <div className="container py-8 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Configurações do Site</h1>
          <p className="text-muted-foreground mt-2">Personalize informações e links sociais</p>
        </div>
        <Button onClick={handleSaveAll} disabled={updateMutation.isPending}>
          {updateMutation.isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save className="w-4 h-4 mr-2" />
          )}
          Salvar Tudo
        </Button>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Sobre o Fotógrafo</CardTitle>
            <CardDescription>Informações exibidas na página "Sobre"</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="about_title">Título</Label>
              <Input
                id="about_title"
                value={settings.about_title}
                onChange={(e) => setSettings({ ...settings, about_title: e.target.value })}
                placeholder="Ex: Fotógrafo de Paisagens"
              />
            </div>
            <div>
              <Label htmlFor="about_bio">Biografia</Label>
              <Textarea
                id="about_bio"
                value={settings.about_bio}
                onChange={(e) => setSettings({ ...settings, about_bio: e.target.value })}
                placeholder="Conte sua história, experiência e visão artística..."
                rows={8}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informações de Contato</CardTitle>
            <CardDescription>Email para receber mensagens</CardDescription>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="contact_email">Email de Contato</Label>
              <Input
                id="contact_email"
                type="email"
                value={settings.contact_email}
                onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                placeholder="seu@email.com"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Redes Sociais</CardTitle>
            <CardDescription>Links para suas redes sociais (deixe em branco para ocultar)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="instagram_url">Instagram</Label>
              <Input
                id="instagram_url"
                value={settings.instagram_url}
                onChange={(e) => setSettings({ ...settings, instagram_url: e.target.value })}
                placeholder="https://instagram.com/seu_usuario"
              />
            </div>
            <div>
              <Label htmlFor="facebook_url">Facebook</Label>
              <Input
                id="facebook_url"
                value={settings.facebook_url}
                onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })}
                placeholder="https://facebook.com/seu_perfil"
              />
            </div>
            <div>
              <Label htmlFor="twitter_url">Twitter/X</Label>
              <Input
                id="twitter_url"
                value={settings.twitter_url}
                onChange={(e) => setSettings({ ...settings, twitter_url: e.target.value })}
                placeholder="https://twitter.com/seu_usuario"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
