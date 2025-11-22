import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, Send, CheckCircle } from "lucide-react";
import { Link } from "wouter";
import { APP_TITLE } from "@/const";
import { toast } from "sonner";
import LanguageSelector from "@/components/LanguageSelector";
import { useAuth } from "@/_core/hooks/useAuth";
import { Settings } from "lucide-react";

export default function Contact() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const { data: settings } = trpc.settings.get.useQuery();

  const sendMutation = trpc.contact.send.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
      toast.success("Mensagem enviada com sucesso!");
    },
    onError: (error) => {
      toast.error(`Erro ao enviar mensagem: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Por favor, preencha todos os campos");
      return;
    }
    sendMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-light tracking-wider">
            {APP_TITLE}
          </Link>
          <div className="flex items-center gap-8">
            <Link href="/gallery" className="text-sm uppercase tracking-wider hover:text-primary transition-colors">
              Galeria
            </Link>
            <Link href="/about" className="text-sm uppercase tracking-wider hover:text-primary transition-colors">
              Sobre
            </Link>
            <Link href="/contact" className="text-sm uppercase tracking-wider text-primary">
              Contato
            </Link>
            <LanguageSelector />
            {user?.role === 'admin' && (
              <Link href="/admin" className="flex items-center gap-2 text-sm uppercase tracking-wider hover:text-primary transition-colors border border-primary/30 px-3 py-1 rounded">
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}
          </div>
        </div>
      </nav>

      <div className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-light tracking-wider mb-6">Contato</h1>
            <div className="w-24 h-px bg-primary mx-auto mb-6" />
            <p className="text-gray-400 text-lg">
              Entre em contato para projetos, colaborações ou informações
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h2 className="text-2xl font-light tracking-wide mb-4">Mensagem Enviada!</h2>
              <p className="text-gray-400 mb-8">
                Obrigado pelo contato. Responderei em breve.
              </p>
              <Button
                variant="outline"
                onClick={() => setSubmitted(false)}
                className="border-white/30 bg-transparent hover:bg-white hover:text-black"
              >
                Enviar Nova Mensagem
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-white mb-2 block">Nome *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Seu nome completo"
                  className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-primary"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-white mb-2 block">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="seu@email.com"
                  className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-primary"
                  required
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-white mb-2 block">Mensagem *</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Escreva sua mensagem aqui..."
                  rows={8}
                  className="bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:border-primary resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={sendMutation.isPending}
                className="w-full"
              >
                {sendMutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 mr-2" />
                    Enviar Mensagem
                  </>
                )}
              </Button>
            </form>
          )}

          {settings?.contact_email && (
            <div className="mt-12 pt-12 border-t border-white/10 text-center">
              <p className="text-gray-400 text-sm mb-2">Ou envie um email diretamente para:</p>
              <a
                href={`mailto:${settings.contact_email}`}
                className="text-primary hover:underline"
              >
                {settings.contact_email}
              </a>
            </div>
          )}
        </div>
      </div>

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
