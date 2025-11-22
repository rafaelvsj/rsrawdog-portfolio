import { trpc } from "@/lib/trpc";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, Mail, MailOpen } from "lucide-react";
import { toast } from "sonner";

export default function AdminMessages() {
  const utils = trpc.useUtils();
  const { data: messages, isLoading } = trpc.contact.list.useQuery();

  const markReadMutation = trpc.contact.markRead.useMutation({
    onSuccess: () => {
      utils.contact.list.invalidate();
      toast.success("Mensagem marcada como lida");
    },
  });

  const handleMarkRead = (id: number) => {
    markReadMutation.mutate({ id });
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
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Mensagens de Contato</h1>
        <p className="text-muted-foreground mt-2">Mensagens recebidas através do formulário de contato</p>
      </div>

      <div className="space-y-4">
        {messages && messages.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Nenhuma mensagem recebida ainda.</p>
            </CardContent>
          </Card>
        )}
        {messages?.map((message) => (
          <Card key={message.id} className={message.isRead === 0 ? "border-primary" : ""}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle className="text-lg">{message.name}</CardTitle>
                    {message.isRead === 0 && <Badge variant="default">Nova</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{message.email}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(message.createdAt).toLocaleString('pt-BR')}
                  </p>
                </div>
                {message.isRead === 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleMarkRead(message.id)}
                    disabled={markReadMutation.isPending}
                  >
                    {markReadMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <MailOpen className="w-4 h-4 mr-2" />
                        Marcar como lida
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-muted p-4 rounded-lg">
                <p className="whitespace-pre-wrap">{message.message}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
