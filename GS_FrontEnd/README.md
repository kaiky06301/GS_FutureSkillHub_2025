# FutureSkill Hub

## 📋 Título e Descrição

**FutureSkill Hub** é uma plataforma educacional moderna desenvolvida como Single Page Application (SPA) para facilitar o aprendizado de habilidades tecnológicas. A aplicação oferece trilhas de aprendizado personalizadas, permitindo que estudantes desenvolvam suas competências de forma estruturada e progressiva.

A plataforma foi desenvolvida utilizando as mais modernas tecnologias web, garantindo uma experiência de usuário fluida, responsiva e acessível em qualquer dispositivo.

---

## 📊 Status do Projeto

✅ **Projeto Concluído**

- [x] Estrutura inicial e configurações
- [x] Design System e Context API
- [x] Páginas obrigatórias implementadas
- [x] Integração com API (simulada)
- [x] Documentação completa

---

## 📑 Sumário

1. [Título e Descrição](#-título-e-descrição)
2. [Status do Projeto](#-status-do-projeto)
3. [Sobre o Projeto](#-sobre-o-projeto)
4. [Tecnologias Utilizadas](#-tecnologias-utilizadas)
5. [Instalação](#-instalação)
6. [Como Usar](#-como-usar)
7. [Estrutura de Pastas](#-estrutura-de-pastas)
8. [Endpoints ou Rotas Principais](#-endpoints-ou-rotas-principais)
9. [Autores e Créditos](#-autores-e-créditos)
10. [Screenshots / Demonstração](#-screenshots--demonstração)
11. [Contato](#-contato)
12. [Links Adicionais](#-links-adicionais)

---

## 🎯 Sobre o Projeto

O **FutureSkill Hub** foi desenvolvido como parte de um projeto acadêmico com o objetivo de criar uma plataforma educacional completa e moderna. A aplicação permite que estudantes:

- Explore trilhas de aprendizado personalizadas
- Acompanhe seu progresso em tempo real
- Adicione novos cursos através de um formulário intuitivo
- Navegue por uma interface responsiva e moderna
- Aproveite o modo escuro/claro para uma experiência visual confortável

A plataforma foi projetada seguindo as melhores práticas de desenvolvimento web moderno, utilizando TypeScript para type safety, React para a interface, e Tailwind CSS para estilização responsiva.

---

## 🛠 Tecnologias Utilizadas

### Frontend
- **React 18.3.1** - Biblioteca JavaScript para construção de interfaces de usuário
- **TypeScript 5.5.3** - Superset do JavaScript com tipagem estática
- **Vite 5.3.1** - Build tool moderna e rápida para desenvolvimento frontend
- **Tailwind CSS 3.4.4** - Framework CSS utility-first para estilização
- **React Router DOM 6.26.0** - Biblioteca de roteamento para React

### Ferramentas de Desenvolvimento
- **ESLint** - Linter para JavaScript/TypeScript
- **PostCSS** - Processador CSS
- **Autoprefixer** - Plugin PostCSS para adicionar prefixos de vendor

### Arquitetura
- **Context API** - Gerenciamento de estado global (tema escuro/claro)
- **Custom Hooks** - Hooks personalizados para integração com API
- **TypeScript Interfaces** - Tipagem forte para dados da aplicação

---

## 📦 Instalação

### Pré-requisitos

- Node.js (versão 20.19.0 ou superior recomendada)
- npm ou yarn

### Passos para Instalação

1. **Clone o repositório** (ou baixe os arquivos do projeto):
   ```bash
   git clone [URL-DO-REPOSITORIO]
   cd GS-front
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente** (opcional):
   Crie um arquivo `.env` na raiz do projeto:
   ```env
   VITE_API_URL=https://sua-api.com
   ```

4. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

5. **Acesse a aplicação**:
   Abra seu navegador em `http://localhost:5173`

### Build para Produção

Para criar uma build de produção:

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `dist/`.

---

## 🚀 Como Usar

### Acesso à Aplicação

**URL de Deploy (Vercel):** [Adicione aqui a URL do deploy]

### Navegação

A aplicação possui as seguintes rotas principais:

- **/** - Página inicial com apresentação do projeto
- **/integrantes** - Página com informações dos desenvolvedores
- **/sobre** - Informações detalhadas sobre o projeto
- **/faq** - Perguntas frequentes
- **/dashboard** - Área do estudante com trilhas e formulário de cursos

### Funcionalidades Principais

1. **Alternar Tema**: Clique no ícone de sol/lua no header para alternar entre modo claro e escuro
2. **Explorar Trilhas**: Acesse o Dashboard para ver as trilhas de aprendizado disponíveis
3. **Adicionar Curso**: Use o formulário no Dashboard para criar novos cursos
4. **Navegação**: Use o menu superior para navegar entre as páginas

---

## 📁 Estrutura de Pastas

```
GS-front/
├── public/                 # Arquivos estáticos
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── Header.tsx      # Cabeçalho com navegação
│   │   ├── Footer.tsx      # Rodapé
│   │   └── Layout.tsx      # Layout principal
│   ├── contexts/           # Context API
│   │   └── ThemeContext.tsx # Context para tema escuro/claro
│   ├── hooks/              # Custom hooks
│   │   └── useApi.ts       # Hook para integração com API
│   ├── pages/              # Páginas da aplicação
│   │   ├── Home.tsx        # Página inicial
│   │   ├── Integrantes.tsx # Página de integrantes
│   │   ├── Sobre.tsx       # Página sobre o projeto
│   │   ├── FAQ.tsx         # Página de perguntas frequentes
│   │   └── Dashboard.tsx   # Dashboard do estudante
│   ├── types/              # Definições de tipos TypeScript
│   │   └── index.ts        # Interfaces e tipos
│   ├── App.tsx             # Componente principal
│   ├── main.tsx            # Ponto de entrada
│   └── index.css           # Estilos globais
├── index.html              # HTML principal
├── package.json            # Dependências do projeto
├── tsconfig.json           # Configuração TypeScript
├── tailwind.config.js      # Configuração Tailwind CSS
├── vite.config.ts          # Configuração Vite
└── README.md               # Este arquivo
```

---

## 🛣 Endpoints ou Rotas Principais

### Rotas da Aplicação

| Rota | Descrição | Componente |
|------|-----------|------------|
| `/` | Página inicial | `Home.tsx` |
| `/integrantes` | Página de identificação dos integrantes | `Integrantes.tsx` |
| `/sobre` | Sobre o projeto | `Sobre.tsx` |
| `/faq` | Perguntas frequentes | `FAQ.tsx` |
| `/dashboard` | Dashboard do estudante | `Dashboard.tsx` |

### Endpoints da API (Simulados)

A aplicação está preparada para integrar com uma API Java. Os endpoints esperados são:

- `GET /trilhas` - Lista todas as trilhas de aprendizado
- `POST /cursos` - Cria um novo curso
- `PUT /cursos/:id` - Atualiza um curso existente
- `DELETE /cursos/:id` - Remove um curso

**Nota**: A URL base da API pode ser configurada através da variável de ambiente `VITE_API_URL`.

---

## 👥 Autores e Créditos

### Equipe de Desenvolvimento

Este projeto foi desenvolvido pelos seguintes integrantes da turma **1TDSB**:

#### Kaiky de Oliveira Silva
- **RM**: 566067
- **Turma**: 1TDSB
- **LinkedIn**: [https://www.linkedin.com/in/kaikyoliveirasilva/](https://www.linkedin.com/in/kaikyoliveirasilva/)
- **GitHub**: [https://github.com/kaiky06301](https://github.com/kaiky06301)

#### Gabriel Santos Claudino
- **RM**: 564054
- **Turma**: 1TDSB
- **LinkedIn**: [https://www.linkedin.com/in/gabriel-santos-8586a1315/](https://www.linkedin.com/in/gabriel-santos-8586a1315/)
- **GitHub**: [https://github.com/Gabriel020305](https://github.com/Gabriel020305)

#### Erick Bernardes Bradaschia
- **RM**: 565733
- **Turma**: 1TDSB
- **LinkedIn**: [https://www.linkedin.com/in/erick-bernardes-b4123b355/](https://www.linkedin.com/in/erick-bernardes-b4123b355/)
- **GitHub**: [https://github.com/ECK54](https://github.com/ECK54)

### Créditos

- **React Team** - Pela excelente biblioteca React
- **Vite Team** - Pela ferramenta de build moderna
- **Tailwind Labs** - Pelo framework CSS utility-first
- **TypeScript Team** - Pela linguagem com tipagem estática

---

## 📸 Screenshots / Demonstração

### Vídeo de Demonstração

**Link do YouTube**: [Adicione aqui o link do vídeo de demonstração]

### Screenshots

#### Página Inicial
![Página Inicial](https://via.placeholder.com/800x400?text=Página+Inicial)

#### Dashboard
![Dashboard](https://via.placeholder.com/800x400?text=Dashboard)

#### Modo Escuro
![Modo Escuro](https://via.placeholder.com/800x400?text=Modo+Escuro)

#### Página de Integrantes
![Integrantes](https://via.placeholder.com/800x400?text=Página+de+Integrantes)

---

## 📞 Contato

### Informações de Contato dos Integrantes

#### Kaiky de Oliveira Silva
- **Nome**: Kaiky de Oliveira Silva
- **RM**: 566067
- **Turma**: 1TDSB
- **Imagem**: ![Kaiky](https://via.placeholder.com/200)
- **LinkedIn**: [https://www.linkedin.com/in/kaikyoliveirasilva/](https://www.linkedin.com/in/kaikyoliveirasilva/)
- **GitHub**: [https://github.com/kaiky06301](https://github.com/kaiky06301)

#### Gabriel Santos Claudino
- **Nome**: Gabriel Santos Claudino
- **RM**: 564054
- **Turma**: 1TDSB
- **Imagem**: ![Gabriel](https://via.placeholder.com/200)
- **LinkedIn**: [https://www.linkedin.com/in/gabriel-santos-8586a1315/](https://www.linkedin.com/in/gabriel-santos-8586a1315/)
- **GitHub**: [https://github.com/Gabriel020305](https://github.com/Gabriel020305)

#### Erick Bernardes Bradaschia
- **Nome**: Erick Bernardes Bradaschia
- **RM**: 565733
- **Turma**: 1TDSB
- **Imagem**: ![Erick](https://via.placeholder.com/200)
- **LinkedIn**: [https://www.linkedin.com/in/erick-bernardes-b4123b355/](https://www.linkedin.com/in/erick-bernardes-b4123b355/)
- **GitHub**: [https://github.com/ECK54](https://github.com/ECK54)

---

## 🔗 Links Adicionais

### Repositório
- **GitHub**: [Adicione aqui o link do repositório GitHub]

### Deploy
- **Vercel**: [Adicione aqui a URL do deploy na Vercel]

### Documentação
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Router Documentation](https://reactrouter.com/)

---

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais como parte de um projeto acadêmico.

---

**Desenvolvido com ❤️ pela equipe FutureSkill Hub - Turma 1TDSB**

