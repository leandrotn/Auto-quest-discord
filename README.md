# 🤖 Auto Quest Discord

**Automação e gerenciamento de quests para Discord.**

O Auto Quest Discord é um projeto desenvolvido em Node.js e TypeScript, utilizando a biblioteca Discord.js para integração com a API do Discord.

O projeto possui uma estrutura modular, permitindo organizar eventos, funções, configurações e componentes de forma independente, facilitando sua manutenção e expansão.

---

## ✨ Tecnologias

- **Node.js** — ambiente de execução.
- **TypeScript** — tipagem e organização do código.
- **Discord.js v14** — integração com a API do Discord.
- **tsx** — execução de arquivos TypeScript.
- **wio.db** — armazenamento de dados.

## 📁 Estrutura do projeto

```text
Auto-quest-discord/
│
├── configs/          # Configurações e constantes
├── database/         # Dados e armazenamento
├── discord/          # Eventos e componentes Discord
├── functions/        # Funções auxiliares
│
├── index.ts          # Inicialização do bot
├── config.json       # Configurações privadas
├── package.json      # Dependências e scripts
├── tsconfig.json     # Configuração TypeScript
└── README.md
```

## 🚀 Instalação

### 1. Pré-requisitos

Antes de começar, você precisará de:

- Node.js instalado.
- Uma conta no Discord.
- Uma aplicação criada no Discord Developer Portal.

### 2. Baixe o projeto

```bash
git clone https://github.com/leandrotn/Auto-quest-discord.git
```

Entre na pasta:

```bash
cd Auto-quest-discord
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure seu bot

Acesse o [Discord Developer Portal](https://discord.com/developers/applications).

1. Crie uma aplicação.
2. Entre na seção **Bot**.
3. Crie ou configure o usuário do bot.
4. Copie o token privado.

Na pasta principal do projeto, crie um arquivo chamado `config.json`:

```json
{
  "BOT_TOKEN": "SEU_TOKEN_AQUI",
  "DISCORD_CLIENT_ID": "ID_DA_APLICACAO",
  "GUILD_ID": "ID_DO_SERVIDOR",
  "owners": [
    "SEU_ID_DO_DISCORD"
  ]
}
```

**Importante:** substitua os valores de exemplo pelos seus próprios dados. O token é privado e nunca deve ser compartilhado ou publicado.

Os campos `DISCORD_CLIENT_ID`, `GUILD_ID` e `owners` são opcionais na interface de configuração do projeto.

### 5. Configure as permissões

No Discord Developer Portal, acesse **Bot → Privileged Gateway Intents**.

Ative os intents necessários:

- Server Members Intent
- Message Content Intent

Na instalação do bot no servidor, conceda as permissões necessárias para as funcionalidades que pretende utilizar.

### 6. Execute o projeto

Para iniciar normalmente:

```bash
npm run start
```

Para desenvolvimento, com reinicialização automática:

```bash
npm run dev
```

Para verificar os tipos do TypeScript:

```bash
npm run check
```

---

## 🛠️ Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run start` | Inicia o bot |
| `npm run dev` | Executa em modo desenvolvimento |
| `npm run check` | Verifica o TypeScript |
| `npm run deploy` | Executa o ponto de entrada |

## 🔐 Segurança

Algumas recomendações importantes:

- Nunca publique seu token do Discord.
- Não compartilhe arquivos de configuração privados.
- Não envie credenciais para repositórios públicos.
- Utilize variáveis ou arquivos locais para armazenar informações sensíveis.
- Caso um token seja exposto, revogue-o e gere outro imediatamente.

## 📌 Contribuição

Contribuições, melhorias e sugestões são bem-vindas!

Se encontrar algum problema ou tiver uma sugestão, abra uma Issue no GitHub.

## 📄 Licença

Consulte os termos de utilização e a licença definidos pelo responsável pelo projeto antes de redistribuir ou modificar o código.

---

**Desenvolvido por [@leandrotn](https://github.com/leandrotn)**

⭐ Se o projeto foi útil para você, considere deixar uma estrela no repositório!
