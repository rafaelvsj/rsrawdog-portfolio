import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { Link } from "wouter";
import { APP_TITLE } from "@/const";
import LanguageSelector from "@/components/LanguageSelector";
import TranslatedText from "@/components/TranslatedText";
import { useAuth } from "@/_core/hooks/useAuth";
import { Settings } from "lucide-react";

export default function About() {
  const { user } = useAuth();
  const { data: settings, isLoading } = trpc.settings.get.useQuery();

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
            <Link href="/about" className="text-sm uppercase tracking-wider text-primary">
              Sobre
            </Link>
            <Link href="/contact" className="text-sm uppercase tracking-wider hover:text-primary transition-colors">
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
        <div className="container mx-auto max-w-4xl">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              <div className="text-center mb-16">
                <TranslatedText 
                  as="h1" 
                  text={settings?.about_title || "Sobre o Fotógrafo"} 
                  className="text-5xl md:text-6xl font-light tracking-wider mb-6" 
                />
                <div className="w-24 h-px bg-primary mx-auto" />
              </div>

              <div className="prose prose-invert prose-lg max-w-none">
                {settings?.about_bio ? (
                  <TranslatedText 
                    as="div" 
                    text={settings.about_bio} 
                    className="text-gray-300 leading-relaxed whitespace-pre-wrap text-lg" 
                  />
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-400">
                      As informações sobre o fotógrafo ainda não foram configuradas.
                    </p>
                    <p className="text-gray-500 text-sm mt-4">
                      Acesse o painel administrativo para adicionar sua biografia.
                    </p>
                  </div>
                )}
              </div>

              {/* Social Links */}
              {(settings?.instagram_url || settings?.facebook_url || settings?.twitter_url) && (
                <div className="mt-16 pt-12 border-t border-white/10">
                  <h3 className="text-2xl font-light tracking-wide text-center mb-8">Redes Sociais</h3>
                  <div className="flex justify-center gap-6">
                    {settings.instagram_url && (
                      <a
                        href={settings.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wider"
                      >
                        Instagram
                      </a>
                    )}
                    {settings.facebook_url && (
                      <a
                        href={settings.facebook_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wider"
                      >
                        Facebook
                      </a>
                    )}
                    {settings.twitter_url && (
                      <a
                        href={settings.twitter_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wider"
                      >
                        Twitter
                      </a>
                    )}
                  </div>
                </div>
              )}
            </>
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
