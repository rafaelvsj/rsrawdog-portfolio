import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Loader2, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import { APP_TITLE } from "@/const";
import LanguageSelector from "@/components/LanguageSelector";
import TranslatedText from "@/components/TranslatedText";
import { useAuth } from "@/_core/hooks/useAuth";
import { Settings } from "lucide-react";
import { useTranslations } from "@/i18n/translations";

export default function PublicHome() {
  const { user } = useAuth();
  const t = useTranslations();
  const { data: featuredImages, isLoading: loadingFeatured } = trpc.images.featured.useQuery();
  const { data: collections, isLoading: loadingCollections } = trpc.collections.list.useQuery();
  const { data: settings } = trpc.settings.get.useQuery();

  const scrollToGallery = () => {
    document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="w-12 h-12">
            {/* Espaço reservado para logo futura */}
          </div>
          <div className="flex items-center gap-6">
            <Link href="/gallery" className="text-sm uppercase tracking-wider hover:text-primary transition-colors">
              {t.navGallery}
            </Link>
            <Link href="/about" className="text-sm uppercase tracking-wider hover:text-primary transition-colors">
              {t.navAbout}
            </Link>
            <Link href="/contact" className="text-sm uppercase tracking-wider hover:text-primary transition-colors">
              {t.navContact}
            </Link>
            <LanguageSelector />
            {user?.role === 'admin' && (
              <Link href="/admin" className="flex items-center gap-2 text-sm uppercase tracking-wider hover:text-primary transition-colors border border-primary/30 px-3 py-1 rounded">
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">{t.navAdmin}</span>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {featuredImages && featuredImages.length > 0 && (
          <div className="absolute inset-0">
            <img
              src={featuredImages[0].imageUrl}
              alt=""
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
          </div>
        )}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-serif font-thin tracking-[0.3em] uppercase mb-4 text-white">
            {t.heroName}
          </h1>
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-px w-16 bg-primary/50"></div>
            <h2 className="text-2xl md:text-3xl font-serif font-light tracking-[0.2em] text-primary italic">
              {t.heroTitle}
            </h2>
            <div className="h-px w-16 bg-primary/50"></div>
          </div>
          <p className="text-base md:text-lg font-sans font-light tracking-wide text-gray-400 mb-12 italic">
            {t.heroSubtitle}
          </p>
          <Button
            variant="outline"
            size="lg"
            onClick={scrollToGallery}
            className="border-white/30 bg-transparent hover:bg-white hover:text-black text-white transition-all"
          >
            {t.heroButton}
            <ChevronDown className="ml-2 w-5 h-5" />
          </Button>
        </div>
        <button
          onClick={scrollToGallery}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <ChevronDown className="w-8 h-8 text-white/60" />
        </button>
      </section>

      {/* Featured Images Section */}
      <section id="gallery" className="py-24 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light tracking-wider mb-4">
              {t.featuredTitle}
            </h2>
            <p className="text-gray-400 text-lg">{t.featuredSubtitle}</p>
          </div>

          {loadingFeatured ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : featuredImages && featuredImages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredImages.map((image) => (
                <div
                  key={image.id}
                  className="group relative aspect-square overflow-hidden bg-gray-900 cursor-pointer"
                >
                  <img
                    src={image.imageUrl}
                    alt={image.title || ""}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center px-6">
                      {image.title && (
                        <TranslatedText 
                          as="h3" 
                          text={image.title} 
                          className="text-xl font-light tracking-wide mb-2" 
                        />
                      )}
                      {image.description && (
                        <TranslatedText 
                          as="p" 
                          text={image.description} 
                          className="text-sm text-gray-300" 
                        />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-400">{t.featuredEmpty}</p>
            </div>
          )}
        </div>
      </section>

      {/* Collections Section */}
      {collections && collections.length > 0 && (
        <section className="py-24 px-6 bg-gray-950">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light tracking-wider mb-4">{t.collectionsTitle}</h2>
              <p className="text-gray-400 text-lg">{t.collectionsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {collections.map((collection) => (
                <Link key={collection.id} href={`/gallery?collection=${collection.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-gray-900 mb-4">
                      {collection.coverImageUrl && (
                        <img
                          src={collection.coverImageUrl}
                          alt={collection.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <TranslatedText 
                          as="h3" 
                          text={collection.name} 
                          className="text-2xl font-light tracking-wide" 
                        />
                      </div>
                    </div>
                    {collection.description && (
                      <TranslatedText 
                        as="p" 
                        text={collection.description} 
                        className="text-gray-400 text-sm" 
                      />
                    )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="container mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {t.heroName}. {t.footerRights}
          </p>
        </div>
      </footer>
    </div>
  );
}
