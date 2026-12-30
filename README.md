# Projects API

API NestJS que fornece os projetos do GitHub selecionados para um portfolio.

## Configuração

Defina estas variáveis no ambiente ou em um arquivo `.env`:

```env
GITHUB_USERNAME=seu-usuario
PORTFOLIO_TOPIC=portfolio
PORT=3000
```

Adicione o tópico configurado (`portfolio` por padrão) aos repositórios que devem aparecer. Em cada repositório selecionado, coloque a imagem de apresentação em `src/assets/imgs/banner.png`, na branch padrão.

## Endpoint

`GET /projects` retorna uma lista com os projetos que possuem o tópico configurado:

```json
[
  {
    "name": "meu-projeto",
    "link": "https://github.com/seu-usuario/meu-projeto",
    "image": "https://raw.githubusercontent.com/seu-usuario/meu-projeto/main/src/assets/imgs/banner.png",
    "description": "Descrição do projeto"
  }
]
```

Se `src/assets/imgs/banner.png` não existir, `image` será `null`. Se a descrição do GitHub estiver vazia, a API retorna `Sem descrição disponível.`

## Desenvolvimento

```bash
npm install
npm run start:dev
```

## Verificação

```bash
npm test
npm run build
```
