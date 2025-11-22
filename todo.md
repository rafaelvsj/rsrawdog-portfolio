# RSrawdog Portfolio - TODO

## Banco de Dados
- [x] Criar tabela de coleções (collections)
- [x] Criar tabela de imagens (images)
- [x] Criar tabela de configurações do site (site_settings)
- [x] Criar tabela de mensagens de contato (contact_messages)

## Backend (tRPC Routers)
- [x] Router de coleções: criar, listar, editar, deletar, reordenar
- [x] Router de imagens: upload, listar, editar metadados, deletar, associar a coleções
- [x] Router de configurações: sobre, layout preferences, social links
- [x] Router de contato: enviar mensagem, listar mensagens (admin)

## Painel Administrativo
- [x] Layout do dashboard com sidebar
- [x] Página de gerenciamento de coleções
- [x] Página de upload e gerenciamento de imagens
- [ ] Interface de drag-and-drop para reordenar coleções e imagens
- [x] Página de configurações do site (sobre, biografia, redes sociais)
- [x] Página de mensagens de contato recebidas
- [ ] Seletor de layout para homepage (grid, masonry, carousel)

## Frontend Público
- [x] Landing page com hero section e imagens destacadas
- [x] Página de galeria com filtro por coleções
- [x] Visualização de imagem em lightbox
- [x] Página "Sobre" com biografia do fotógrafo
- [x] Página de contato com formulário
- [x] Proteção de imagens (desabilitar clique direito, marca d'água)
- [ ] Navegação responsiva com menu hamburger

## Estética e Design
- [x] Implementar paleta de cores minimalista (preto, branco, dourado)
- [x] Adicionar fontes sofisticadas (serif para títulos, sans-serif para corpo)
- [x] Aplicar espaçamento generoso e layout clean
- [x] Animações sutis (fade-in, parallax)
- [x] Design responsivo para mobile e tablet

## Testes
- [x] Testes de backend para routers de coleções
- [x] Testes de backend para routers de imagens
- [x] Testes de backend para routers de configurações
- [x] Testes de backend para router de contato

## Integração e Deploy
- [x] Preparar para integração futura com redes sociais
- [x] Criar checkpoint final
- [x] Documentação de uso do painel administrativo

## Correções de Bugs
- [x] Corrigir erro de <a> aninhado na página inicial (PublicHome)

## Internacionalização (i18n)
- [ ] Atualizar nome do portfólio para "Rafael Sanches" (via Settings UI)
- [x] Implementar sistema de detecção automática de idioma do navegador
- [x] Criar seletor manual de idioma (PT/ES/EN)
- [x] Implementar backend de tradução automática usando LLM
- [x] Criar cache de traduções no banco de dados
- [x] Atualizar todas as páginas públicas para usar sistema de tradução
- [x] Atualizar painel admin para traduzir conteúdo automaticamente
- [x] Testar tradução automática de legendas e posts

## UX Improvements
- [x] Adicionar botão "Admin" no menu público (visível apenas para admins logados)

## Sistema de Tags
- [x] Adicionar tabela de tags no banco de dados
- [x] Criar relação many-to-many entre imagens e tags
- [x] Implementar CRUD de tags no backend
- [ ] Adicionar interface de tags no admin de imagens
- [ ] Implementar filtro por múltiplas tags na galeria pública

## Modo Slideshow
- [ ] Criar componente de slideshow em tela cheia
- [ ] Implementar navegação automática com timer
- [ ] Adicionar controles de play/pause e navegação manual
- [ ] Integrar slideshow nas páginas de coleção

## Estatísticas Dashboard
- [x] Criar tabela de analytics/views no banco de dados
- [x] Implementar tracking de visualizações de imagens
- [x] Criar queries para estatísticas (mais vistas, por período)
- [ ] Adicionar cards de métricas no AdminDashboard
- [ ] Criar gráficos de visualizações ao longo do tempo

## Personalização
- [x] Atualizar nome do site para "Rafael Sanches Portfolio"

## Limpeza
- [x] Remover dados mockup/teste do dashboard e páginas públicas (não há dados mockup, apenas placeholders em formulários)

## Hero Section e Textos Fixos
- [x] Criar sistema de traduções para textos estáticos da interface
- [x] Atualizar hero section: "Rafael Sanches" (linha 1) + "Portfólio Fotográfico" (linha 2, traduzível)
- [x] Adicionar subtítulo traduzível: "A vida sob a minha ótica"
- [x] Testar traduções em PT/ES/EN (funcionando perfeitamente)

## Melhorias Visuais
- [x] Remover texto do menu superior (preparar espaço para logo)
- [x] Melhorar tipografia da hero section (elegância clássica profissional)

## Correções de Texto
- [x] Atualizar subtítulo: "A vida sob minha ótica" (remover artigo "a")

## Melhorias de UX - Gerenciamento de Coleções
- [x] Implementar geração automática de slug (remove acentos, espaços, caracteres especiais)
- [x] Atualizar formulário de coleções com auto-preenchimento de slug
- [x] Criar seletor visual de foto de capa para coleções
- [x] Adicionar backend para atualizar foto de capa da coleção

## Metadados EXIF
- [x] Adicionar campos de metadados EXIF no schema (câmera, lente, ISO, abertura, velocidade, focal)
- [x] Integrar processamento ao endpoint de upload (EXIF + otimização)
- [x] Adicionar toggle "Exibir dados técnicos" no formulário de imagens
- [x] Implementar aviso quando arquivo não contém metadados
- [x] Criar interface discreta de exibição de EXIF no lightbox

## Otimização de Imagens
- [x] Implementar geração de múltiplas versões (thumbnail, média, original)
- [x] Adicionar compressão inteligente mantendo qualidade visual
- [x] Atualizar upload para gerar e armazenar todas as versões
- [ ] Atualizar frontend para servir versão apropriada por contexto

## Drag-and-Drop
- [x] Instalar biblioteca dnd-kit
- [ ] Implementar reordenação de coleções com drag-and-drop
- [ ] Implementar reordenação de imagens com drag-and-drop
- [ ] Adicionar feedback visual durante arraste
- [ ] Salvar ordem automaticamente após soltar

## Navegação Dashboard
- [x] Adicionar botão "Ver Site" no DashboardLayout para voltar à página principal

## Documentação e GitHub
- [x] Criar README.md com sumário completo do projeto
- [ ] Criar checkpoint final
- [ ] Criar repositório no GitHub
- [ ] Fazer push do código para o GitHub
