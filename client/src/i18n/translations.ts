/**
 * Traduções estáticas da interface
 * Textos fixos que não vêm do banco de dados
 */

export type Language = 'pt' | 'es' | 'en';

export const translations = {
  pt: {
    // Hero Section
    heroName: "Rafael Sanches",
    heroTitle: "Portfólio Fotográfico",
    heroSubtitle: "A vida sob a minha ótica",
    heroButton: "Explorar Portfólio",
    
    // Navigation
    navGallery: "Galeria",
    navAbout: "Sobre",
    navContact: "Contato",
    navAdmin: "Admin",
    
    // Featured Section
    featuredTitle: "Fotografias em Destaque",
    featuredSubtitle: "Seleção das melhores imagens do portfólio",
    featuredEmpty: "Nenhuma imagem em destaque no momento.",
    
    // Collections Section
    collectionsTitle: "Coleções",
    collectionsSubtitle: "Explore as diferentes séries fotográficas",
    collectionsEmpty: "Nenhuma coleção disponível no momento.",
    collectionsButton: "Ver Coleção",
    
    // Footer
    footerRights: "Todos os direitos reservados.",
    
    // Gallery Page
    galleryTitle: "Galeria",
    gallerySubtitle: "Explore todas as fotografias",
    galleryFilter: "Filtrar por coleção",
    galleryAll: "Todas",
    galleryEmpty: "Nenhuma imagem disponível no momento.",
    
    // About Page
    aboutTitle: "Sobre",
    aboutEmpty: "Configure suas informações na página de Configurações do painel admin.",
    
    // Contact Page
    contactTitle: "Contato",
    contactSubtitle: "Entre em contato para projetos e colaborações",
    contactName: "Nome",
    contactNamePlaceholder: "Seu nome completo",
    contactEmail: "Email",
    contactEmailPlaceholder: "seu@email.com",
    contactMessage: "Mensagem",
    contactMessagePlaceholder: "Escreva sua mensagem aqui...",
    contactSend: "Enviar Mensagem",
    contactSending: "Enviando...",
    contactSuccess: "Mensagem enviada com sucesso!",
    contactSuccessText: "Obrigado pelo contato. Responderei em breve!",
  },
  
  es: {
    // Hero Section
    heroName: "Rafael Sanches",
    heroTitle: "Portafolio Fotográfico",
    heroSubtitle: "La vida bajo mi óptica",
    heroButton: "Explorar Portafolio",
    
    // Navigation
    navGallery: "Galería",
    navAbout: "Acerca",
    navContact: "Contacto",
    navAdmin: "Admin",
    
    // Featured Section
    featuredTitle: "Fotografías Destacadas",
    featuredSubtitle: "Selección de las mejores imágenes del portafolio",
    featuredEmpty: "No hay imágenes destacadas en este momento.",
    
    // Collections Section
    collectionsTitle: "Colecciones",
    collectionsSubtitle: "Explora las diferentes series fotográficas",
    collectionsEmpty: "No hay colecciones disponibles en este momento.",
    collectionsButton: "Ver Colección",
    
    // Footer
    footerRights: "Todos los derechos reservados.",
    
    // Gallery Page
    galleryTitle: "Galería",
    gallerySubtitle: "Explora todas las fotografías",
    galleryFilter: "Filtrar por colección",
    galleryAll: "Todas",
    galleryEmpty: "No hay imágenes disponibles en este momento.",
    
    // About Page
    aboutTitle: "Acerca",
    aboutEmpty: "Configure su información en la página de Configuración del panel de administración.",
    
    // Contact Page
    contactTitle: "Contacto",
    contactSubtitle: "Contáctame para proyectos y colaboraciones",
    contactName: "Nombre",
    contactNamePlaceholder: "Tu nombre completo",
    contactEmail: "Email",
    contactEmailPlaceholder: "tu@email.com",
    contactMessage: "Mensaje",
    contactMessagePlaceholder: "Escribe tu mensaje aquí...",
    contactSend: "Enviar Mensaje",
    contactSending: "Enviando...",
    contactSuccess: "¡Mensaje enviado con éxito!",
    contactSuccessText: "Gracias por contactarme. ¡Responderé pronto!",
  },
  
  en: {
    // Hero Section
    heroName: "Rafael Sanches",
    heroTitle: "Photography Portfolio",
    heroSubtitle: "Life through my lens",
    heroButton: "Explore Portfolio",
    
    // Navigation
    navGallery: "Gallery",
    navAbout: "About",
    navContact: "Contact",
    navAdmin: "Admin",
    
    // Featured Section
    featuredTitle: "Featured Photography",
    featuredSubtitle: "Selection of the best images from the portfolio",
    featuredEmpty: "No featured images at the moment.",
    
    // Collections Section
    collectionsTitle: "Collections",
    collectionsSubtitle: "Explore the different photographic series",
    collectionsEmpty: "No collections available at the moment.",
    collectionsButton: "View Collection",
    
    // Footer
    footerRights: "All rights reserved.",
    
    // Gallery Page
    galleryTitle: "Gallery",
    gallerySubtitle: "Explore all photographs",
    galleryFilter: "Filter by collection",
    galleryAll: "All",
    galleryEmpty: "No images available at the moment.",
    
    // About Page
    aboutTitle: "About",
    aboutEmpty: "Configure your information in the Settings page of the admin panel.",
    
    // Contact Page
    contactTitle: "Contact",
    contactSubtitle: "Get in touch for projects and collaborations",
    contactName: "Name",
    contactNamePlaceholder: "Your full name",
    contactEmail: "Email",
    contactEmailPlaceholder: "your@email.com",
    contactMessage: "Message",
    contactMessagePlaceholder: "Write your message here...",
    contactSend: "Send Message",
    contactSending: "Sending...",
    contactSuccess: "Message sent successfully!",
    contactSuccessText: "Thank you for reaching out. I'll respond soon!",
  },
} as const;

export type TranslationKey = keyof typeof translations.pt;

export function useTranslations() {
  const { language } = useLanguage();
  return translations[language];
}

// Hook para usar no contexto React
import { useLanguage } from "@/contexts/LanguageContext";
