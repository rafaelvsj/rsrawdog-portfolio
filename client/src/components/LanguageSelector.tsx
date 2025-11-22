import { useLanguage, SupportedLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const LANGUAGE_NAMES: Record<SupportedLanguage, string> = {
  pt: "Português",
  es: "Español",
  en: "English",
};

const LANGUAGE_FLAGS: Record<SupportedLanguage, string> = {
  pt: "🇧🇷",
  es: "🇪🇸",
  en: "🇺🇸",
};

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-2 text-sm uppercase tracking-wider hover:text-primary transition-colors border-0"
        >
          <Globe className="w-4 h-4" />
          <span className="hidden sm:inline">{language.toUpperCase()}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-black/95 border-white/20">
        {(Object.keys(LANGUAGE_NAMES) as SupportedLanguage[]).map((lang) => (
          <DropdownMenuItem
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`cursor-pointer ${
              language === lang ? "bg-primary/20 text-primary" : "text-white hover:text-primary"
            }`}
          >
            <span className="mr-2">{LANGUAGE_FLAGS[lang]}</span>
            {LANGUAGE_NAMES[lang]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
