# FBC Riograndense — prévia institucional

Primeira versão navegável do novo site do Football Club Riograndense, de Rio Grande/RS. A experiência valoriza a identidade escarlate e ouro, o apelido **Guri Teimoso**, a fundação em 1909 e o título de Campeão Gaúcho de 1939.

## Executar localmente

Requisitos: Node.js 22.13 ou superior e pnpm.

```bash
pnpm install
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`.

## Validar a demonstração

```bash
pnpm build
pnpm test
pnpm lint
```

## Rotas

- `/` — home institucional
- `/clube` — identidade e ficha do clube
- `/historia` — linha do tempo histórica
- `/noticias` — listagem editorial com filtros
- `/noticias/[slug]` — detalhe reutilizável de notícia
- `/estadio` — memória do Estádio Torquato Pontes

## Conteúdo e evolução

Notícias e marcos históricos ficam em arquivos tipados dentro de `data/`, separados da interface. Nesta prévia os conteúdos são locais e usam somente a pesquisa fornecida no projeto. A fonte de dados pode ser substituída futuramente por um CMS ou banco sem redesenhar os componentes.

Não foram implementados painel administrativo, autenticação ou persistência nesta fase. Informações atuais sensíveis — elenco, jogos, diretoria, contatos, endereço e capacidade do estádio — devem ser confirmadas diretamente com o clube antes da publicação oficial.

## Publicação

O projeto usa vinext e gera uma aplicação compatível com Cloudflare Workers:

```bash
pnpm build
```

Os artefatos de publicação são criados em `dist/`. A infraestrutura definitiva deverá ser escolhida após a aprovação da apresentação visual.
