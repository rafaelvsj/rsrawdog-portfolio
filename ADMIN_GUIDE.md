# Guia do Painel Administrativo - RSrawdog Portfolio

## Acesso ao Painel

Para acessar o painel administrativo, navegue até `/admin` no seu site. Você precisará estar autenticado como administrador.

## Funcionalidades Principais

### 1. Visão Geral (Dashboard)

O dashboard apresenta estatísticas gerais do seu portfólio:
- Total de coleções criadas
- Total de imagens no portfólio
- Mensagens não lidas
- Imagens em destaque na homepage

Também oferece ações rápidas para as funcionalidades mais utilizadas.

### 2. Gerenciamento de Coleções

**Criar Nova Coleção:**
1. Clique em "Nova Coleção"
2. Preencha:
   - **Nome**: Nome da coleção (ex: "Paisagens")
   - **Slug**: URL amigável (ex: "paisagens") - será gerado automaticamente
   - **Descrição**: Texto descritivo (opcional)
3. Clique em "Criar"

**Gerenciar Coleções:**
- Use o switch "Visível" para mostrar/ocultar coleções no site público
- Clique no ícone de lápis para editar
- Clique no ícone de lixeira para deletar (todas as imagens associadas serão desvinculadas)

### 3. Gerenciamento de Imagens

**Upload de Imagens:**
1. Clique em "Upload de Imagem"
2. Selecione o arquivo de imagem do seu computador
3. Preencha:
   - **Título**: Nome da fotografia
   - **Descrição**: Detalhes sobre a imagem
   - **Coleção**: Associe a uma coleção (opcional)
4. Clique em "Upload"

**Gerenciar Imagens:**
- **Ícone de Estrela**: Marcar como "Imagem em Destaque" (aparecerá na homepage)
- **Ícone de Olho**: Tornar visível/invisível no site público
- **Ícone de Lixeira**: Deletar imagem permanentemente

**Proteção de Imagens:**
- Clique direito está desabilitado automaticamente nas galerias públicas
- As imagens são armazenadas em S3 com URLs únicas

### 4. Configurações do Site

**Sobre o Fotógrafo:**
- **Título**: Seu título profissional (ex: "Fotógrafo de Paisagens")
- **Biografia**: Conte sua história, experiência e visão artística

**Informações de Contato:**
- **Email de Contato**: Email onde receberá mensagens do formulário

**Redes Sociais:**
- Adicione URLs completas das suas redes sociais
- Deixe em branco para não exibir no site
- Suportado: Instagram, Facebook, Twitter/X

### 5. Mensagens de Contato

Visualize todas as mensagens recebidas através do formulário de contato:
- Mensagens não lidas aparecem com destaque
- Clique em "Marcar como lida" para organizar
- Você receberá notificações automáticas de novas mensagens

## Fluxo de Trabalho Recomendado

### Configuração Inicial:
1. Acesse **Configurações** e preencha suas informações pessoais
2. Crie suas **Coleções** temáticas
3. Faça **Upload das Imagens** e associe às coleções
4. Marque suas melhores fotos como **Destaque**

### Manutenção Regular:
1. Verifique **Mensagens** periodicamente
2. Adicione novas imagens conforme necessário
3. Ajuste visibilidade de coleções e imagens
4. Atualize biografia e informações quando relevante

## Dicas e Boas Práticas

### Imagens:
- Use imagens em alta resolução (mínimo 1920x1080 para backgrounds)
- Mantenha proporções consistentes dentro de cada coleção
- Limite imagens em destaque a 6-12 para melhor impacto visual
- Use títulos e descrições para SEO

### Coleções:
- Crie coleções temáticas coerentes
- Use slugs descritivos e curtos
- Adicione imagens de capa representativas
- Mantenha entre 10-30 imagens por coleção

### Organização:
- Revise e atualize conteúdo regularmente
- Remova imagens antigas ou de menor qualidade
- Responda mensagens de contato prontamente
- Mantenha biografia atualizada com conquistas recentes

## Suporte Técnico

Para questões técnicas ou problemas com o painel administrativo, entre em contato através do suporte da plataforma Manus.

---

**Nota:** Todas as alterações são salvas automaticamente e refletidas imediatamente no site público.
