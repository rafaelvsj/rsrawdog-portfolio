# Rafael Sanches - Portfólio Fotográfico

Portfólio fotográfico profissional minimalista com painel administrativo completo, sistema de internacionalização automática e otimização avançada de imagens.

## 🎯 Visão Geral

Site de portfólio fotográfico desenvolvido para apresentar trabalhos de forma elegante e profissional, com foco em estética minimalista sofisticada inspirada em portfólios de alto nível. O projeto inclui sistema completo de gerenciamento de conteúdo, tradução automática para múltiplos idiomas e processamento inteligente de imagens.

## ✨ Funcionalidades Principais

### Frontend Público
- **Hero Section Elegante**: Nome em destaque com tipografia sofisticada (Playfair Display + Inter)
- **Galeria de Fotos**: Visualização em grid responsivo com lightbox
- **Sistema de Coleções**: Organização temática de fotografias
- **Fotos em Destaque**: Seleção das melhores imagens na landing page
- **Proteção de Imagens**: Desabilitação de clique direito
- **Design Responsivo**: Otimizado para desktop, tablet e mobile
- **Páginas Institucionais**: Sobre, Galeria, Contato

### Internacionalização (i18n)
- **Detecção Automática**: Identifica idioma do navegador do visitante
- **3 Idiomas Suportados**: Português (Brasil), Espanhol, Inglês
- **Tradução Automática**: Conteúdo dinâmico traduzido via LLM
- **Cache Inteligente**: Traduções armazenadas no banco para performance
- **Seletor Manual**: Ícone de globo para trocar idioma manualmente
- **Textos Estáticos**: Interface completamente traduzida

### Painel Administrativo
- **Dashboard Completo**: Visão geral com estatísticas
- **Gerenciamento de Coleções**: CRUD completo com seletor de foto de capa
- **Upload de Imagens**: Sistema com drag-and-drop e preview
- **Auto-geração de Slug**: Conversão automática de nomes para URLs amigáveis
- **Gerenciamento de Tags**: Sistema de categorização de fotos
- **Configurações do Site**: Biografia, email, redes sociais
- **Mensagens de Contato**: Visualização de mensagens recebidas
- **Navegação Intuitiva**: Botão "Ver Site" para retorno rápido

### Processamento de Imagens
- **Extração de EXIF**: Metadados técnicos extraídos automaticamente (câmera, lente, ISO, abertura, velocidade, distância focal)
- **Múltiplas Versões**: Geração automática de 3 tamanhos
  - Original (3000px) - qualidade máxima
  - Média (1200px) - lightbox mobile
  - Thumbnail (400px) - cards de galeria
- **Compressão Inteligente**: Mantém qualidade visual reduzindo tamanho
- **Toggle EXIF**: Controle de exibição de dados técnicos por foto
- **Interface Discreta**: Ícone Info no lightbox para mostrar metadados
- **Lazy Loading**: Carregamento progressivo para performance

### Sistema de Autenticação
- **Manus OAuth**: Autenticação integrada
- **Controle de Acesso**: Apenas proprietário acessa admin
- **Sessão Persistente**: Login mantido entre sessões

## 🛠️ Stack Tecnológica

### Frontend
- **React 19**: Framework UI moderno
- **TypeScript**: Tipagem estática
- **Tailwind CSS 4**: Estilização utilitária
- **Wouter**: Roteamento leve
- **tRPC**: Type-safe API calls
- **shadcn/ui**: Componentes UI elegantes
- **Lucide Icons**: Ícones minimalistas

### Backend
- **Node.js 22**: Runtime JavaScript
- **Express 4**: Framework web
- **tRPC 11**: Type-safe RPC
- **Drizzle ORM**: ORM TypeScript-first
- **MySQL/TiDB**: Banco de dados relacional

### Processamento
- **Sharp**: Otimização e resize de imagens
- **Exifr**: Extração de metadados EXIF
- **LLM Integration**: Tradução automática via IA

### Infraestrutura
- **S3**: Armazenamento de imagens
- **Manus OAuth**: Sistema de autenticação
- **Vite**: Build tool e dev server

## 🎨 Design

### Paleta de Cores
- **Primária**: Preto (#000000)
- **Secundária**: Branco (#FFFFFF)
- **Accent**: Dourado/Bronze (#B8860B)
- **Background**: Gradiente escuro sutil

### Tipografia
- **Títulos**: Playfair Display (serif elegante)
- **Corpo**: Inter (sans-serif moderna)
- **Estilo**: Minimalista sofisticado com tracking amplo

### Princípios
- Espaçamento generoso
- Hierarquia visual clara
- Animações sutis (fade-in, hover)
- Foco na fotografia

## 📦 Estrutura do Projeto

```
rsrawdog-portfolio/
├── client/                 # Frontend React
│   ├── public/            # Assets estáticos
│   └── src/
│       ├── components/    # Componentes reutilizáveis
│       ├── contexts/      # React contexts
│       ├── hooks/         # Custom hooks
│       ├── i18n/          # Traduções estáticas
│       ├── lib/           # Utilitários
│       └── pages/         # Páginas da aplicação
├── server/                # Backend Express + tRPC
│   ├── _core/            # Infraestrutura
│   ├── db.ts             # Query helpers
│   ├── routers.ts        # tRPC procedures
│   ├── imageProcessing.ts # EXIF e otimização
│   └── translation.ts    # Serviço de tradução
├── drizzle/              # Schema e migrations
│   └── schema.ts         # Definição de tabelas
├── shared/               # Tipos compartilhados
└── storage/              # Helpers S3
```

## 🗄️ Banco de Dados

### Tabelas Principais
- **users**: Usuários e autenticação
- **collections**: Coleções temáticas
- **images**: Fotografias com metadados EXIF
- **tags**: Sistema de categorização
- **image_tags**: Relação many-to-many
- **site_settings**: Configurações do site
- **contact_messages**: Mensagens de contato
- **translations**: Cache de traduções
- **image_views**: Analytics de visualizações

## 🚀 Instalação e Uso

### Pré-requisitos
- Node.js 22+
- pnpm
- Banco de dados MySQL/TiDB

### Instalação
```bash
# Instalar dependências
pnpm install

# Configurar banco de dados
pnpm db:push

# Iniciar servidor de desenvolvimento
pnpm dev
```

### Variáveis de Ambiente
As seguintes variáveis são injetadas automaticamente pela plataforma Manus:
- `DATABASE_URL`: String de conexão do banco
- `JWT_SECRET`: Secret para sessões
- `VITE_APP_ID`: ID da aplicação OAuth
- `OAUTH_SERVER_URL`: URL do servidor OAuth
- `BUILT_IN_FORGE_API_KEY`: Chave API para serviços
- E outras...

## 📝 Uso do Painel Admin

1. **Acessar**: Navegue para `/admin`
2. **Login**: Autenticação automática via Manus OAuth
3. **Criar Coleção**: 
   - Vá em "Coleções" → "Criar Nova Coleção"
   - Digite nome (slug gerado automaticamente)
   - Adicione descrição
4. **Upload de Fotos**:
   - Vá em "Imagens" → "Upload"
   - Selecione arquivos (EXIF extraído automaticamente)
   - Escolha coleção
   - Marque como destaque (opcional)
   - Toggle "Exibir dados técnicos" (opcional)
5. **Selecionar Capa**:
   - Em "Coleções", clique no ícone de imagem
   - Selecione foto de capa visualmente
6. **Configurações**:
   - Preencha biografia
   - Adicione email de contato
   - Configure redes sociais

## 🌍 Sistema de Tradução

### Como Funciona
1. Conteúdo adicionado em português (idioma base)
2. Visitante acessa site (idioma detectado automaticamente)
3. Se idioma ≠ português, tradução solicitada ao LLM
4. Tradução armazenada em cache no banco
5. Próximas visualizações usam cache (performance)

### Idiomas Suportados
- **Português (pt-BR)**: Idioma base
- **Espanhol (es)**: Tradução automática
- **Inglês (en)**: Tradução automática
- **Outros**: Fallback para inglês

## 🔒 Segurança

- Autenticação OAuth via Manus
- Sessões com JWT
- Upload de imagens validado
- SQL injection protegido (Drizzle ORM)
- CORS configurado
- Rate limiting implementado

## 📊 Performance

- **Lazy Loading**: Imagens carregam sob demanda
- **Múltiplas Versões**: Tamanho certo para cada contexto
- **Cache de Traduções**: Evita chamadas LLM repetidas
- **Compressão**: Imagens otimizadas mantendo qualidade
- **CDN-ready**: S3 com URLs públicas

## 🎯 Próximas Funcionalidades

### Em Desenvolvimento
- [ ] Drag-and-drop para reordenação de coleções
- [ ] Drag-and-drop para reordenação de imagens
- [ ] Modo slideshow automático
- [ ] Dashboard com estatísticas avançadas

### Planejadas
- [ ] Sistema de busca na galeria
- [ ] Filtros por múltiplas tags
- [ ] Compartilhamento social
- [ ] Watermark automático
- [ ] Galeria em modo grid/masonry/carousel
- [ ] Depoimentos de clientes
- [ ] SEO multilíngue (hreflang)
- [ ] Blog integrado

## 📄 Licença

© 2025 Rafael Sanches. Todos os direitos reservados.

## 🤝 Suporte

Para dúvidas ou suporte, entre em contato através do formulário no site.

---

**Desenvolvido com ❤️ usando Manus Platform**
