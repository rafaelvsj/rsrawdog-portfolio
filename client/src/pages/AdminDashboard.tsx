import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Image, FolderOpen, Mail, Eye } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const { data: collections } = trpc.collections.listAll.useQuery();
  const { data: images } = trpc.images.list.useQuery({ collectionId: undefined });
  const { data: messages } = trpc.contact.list.useQuery();

  const stats = [
    {
      title: "Total de Coleções",
      value: collections?.length || 0,
      icon: FolderOpen,
      description: "Coleções temáticas criadas",
      link: "/admin/collections",
    },
    {
      title: "Total de Imagens",
      value: images?.length || 0,
      icon: Image,
      description: "Fotografias no portfólio",
      link: "/admin/images",
    },
    {
      title: "Mensagens Não Lidas",
      value: messages?.filter((m) => m.isRead === 0).length || 0,
      icon: Mail,
      description: "Mensagens de contato pendentes",
      link: "/admin/messages",
    },
    {
      title: "Imagens em Destaque",
      value: images?.filter((i) => i.isFeatured === 1).length || 0,
      icon: Eye,
      description: "Fotografias destacadas na homepage",
      link: "/admin/images",
    },
  ];

  return (
    <div className="container py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Painel Administrativo</h1>
        <p className="text-muted-foreground mt-2">Bem-vindo ao gerenciamento do seu portfólio fotográfico</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="w-4 h-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                <Link href={stat.link}>
                  <Button variant="link" className="px-0 mt-2">Ver detalhes →</Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Ações Rápidas</CardTitle>
            <CardDescription>Acesso rápido às funcionalidades principais</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/admin/images">
              <Button variant="outline" className="w-full justify-start">
                <Image className="w-4 h-4 mr-2" />
                Upload de Nova Imagem
              </Button>
            </Link>
            <Link href="/admin/collections">
              <Button variant="outline" className="w-full justify-start">
                <FolderOpen className="w-4 h-4 mr-2" />
                Criar Nova Coleção
              </Button>
            </Link>
            <Link href="/admin/settings">
              <Button variant="outline" className="w-full justify-start">
                <Eye className="w-4 h-4 mr-2" />
                Editar Informações do Site
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full justify-start">
                <Eye className="w-4 h-4 mr-2" />
                Visualizar Site Público
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mensagens Recentes</CardTitle>
            <CardDescription>Últimas mensagens de contato recebidas</CardDescription>
          </CardHeader>
          <CardContent>
            {messages && messages.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhuma mensagem recebida ainda.</p>
            ) : (
              <div className="space-y-3">
                {messages?.slice(0, 3).map((message) => (
                  <div key={message.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    <Mail className={`w-4 h-4 mt-1 ${message.isRead === 0 ? "text-primary" : "text-muted-foreground"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{message.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{message.email}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(message.createdAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                ))}
                <Link href="/admin/messages">
                  <Button variant="link" className="px-0 w-full">Ver todas as mensagens →</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
