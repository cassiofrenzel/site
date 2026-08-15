# Arquitetura técnica sugerida para a DEMO

## Princípio
Esta pasta não obriga uma stack específica caso o repositório já tenha uma. Se o projeto começar do zero, escolher uma stack moderna, simples e facilmente migrável. Não amarrar a demo a recursos proprietários de hospedagem.

## Estrutura conceitual
- `/` Home
- `/clube` Institucional
- `/historia` História e linha do tempo
- `/noticias` Listagem
- `/noticias/[slug]` Detalhe
- `/estadio` Estádio

## Conteúdo
Para a prévia, armazenar notícias e marcos históricos em arquivos tipados locais (`data`/`content`). Separar conteúdo de UI. Isso permite substituir a fonte por Supabase/CMS posteriormente sem reconstruir os componentes.

## Futuro CMS
Preparar interfaces/repository layer para futuramente receber:
- Supabase/Postgres
- autenticação de administrador
- storage de imagens
- RLS
- painel `/admin`

Mas NÃO gastar a primeira entrega construindo backend completo se isso atrasar a apresentação visual.

## SEO
- metadata por página
- Open Graph
- favicon derivado do escudo sem redesenhar a marca
- schema Organization/SportsOrganization somente com dados confirmados
- URLs legíveis
- sitemap/robots quando fizer sentido

## Performance
- otimizar imagens
- lazy loading fora do hero
- evitar bibliotecas pesadas para efeitos triviais
- não carregar vídeo de fundo
- manter boa pontuação Lighthouse

## Deploy
A primeira versão é demonstração. Deve rodar localmente com comandos documentados e ser simples de publicar como preview. A infraestrutura comercial definitiva será decidida apenas após aprovação do clube.
