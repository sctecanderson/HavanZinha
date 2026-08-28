## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```
# 🧒 HAVANzinha

Aplicativo mobile educativo desenvolvido para crianças, com uma interface
lúdica e intuitiva voltada ao aprendizado através de jogos, atividades,
quizzes e conteúdos interativos.

> 🚧 Projeto em desenvolvimento

---

## 📱 Sobre o projeto

O HAVANzinha é uma aplicação mobile criada com foco em educação infantil,
buscando transformar o aprendizado em uma experiência mais divertida,
visual e interativa.

O projeto foi desenvolvido a partir de um protótipo de interface criado
no Figma e está sendo convertido para uma aplicação funcional utilizando
React Native.

---

## 🎯 Objetivos

- Criar uma experiência educativa para crianças
- Facilitar o acesso a atividades de aprendizado
- Utilizar elementos visuais e interativos
- Criar uma navegação simples e intuitiva
- Transformar o protótipo do Figma em uma aplicação mobile funcional

---

## 🚀 Tecnologias

- React Native
- Expo
- Expo Router
- TypeScript
- React Native StyleSheet
- Figma
- VS Code

---

## 🧩 Estrutura do projeto

```text
HAVANZINHA/
│
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── jogos.tsx
│   │   ├── estudos.tsx
│   │   ├── conquista.tsx
│   │   └── perfil.tsx
│   │
│   └── splash.tsx
│
├── components/
│   ├── category.tsx
│   └── quizCard.tsx
│
├── src/
│   └── styles/
│       └── home.styles.ts
│
├── assets/
│   └── images/
│       ├── categories/
│       └── menu/
│
├── package.json
└── README.md

🎨 Interface

A interface foi desenvolvida inicialmente no Figma e posteriormente
implementada em React Native.

O projeto utiliza:

Cards com bordas arredondadas
Cores suaves e amigáveis
Ícones personalizados
Imagens ilustrativas
Navegação inferior
Componentização
Layout adaptado para dispositivos móveis

📚 Funcionalidades
Implementadas
 Estrutura inicial do aplicativo
 Navegação com Expo Router
 Tela inicial
 Banner principal
 Categorias Music, Video e Story
 Cards de quizzes
 Quizzes de Inglês, Alemão e Espanhol
 Menu inferior personalizado
 Estados de ícones selecionados
 Tela Jogos
 Tela Estudos
 Tela Conquista
 Tela Perfil
 Organização dos estilos
 Componentização de Category
 Componentização de QuizCard
 
Em desenvolvimento
 Splash Screen final
 Telas de introdução
 Conteúdo real da tela Jogos
 Conteúdo real da tela Estudos
 Sistema de conquistas
 Perfil completo
 Interações e animações
 Sistema de quizzes
 Persistência de dados
 Responsividade e ajustes finais
 Testes
 Build de produção

🛠️ Como executar
Pré-requisitos

Tenha instalado:

Node.js
npm
Expo
Android Studio (para desenvolvimento Android)
VS Code
Instalação

Clone o repositório:

git clone SEU_REPOSITORIO

Entre na pasta:

cd HAVANZINHA

Instale as dependências:

npm install

Execute o projeto:

npx expo start

Para executar no Android:

npx expo run:android

📐 Design

O projeto utiliza o Figma como referência visual para:

Layout
Tipografia
Espaçamentos
Cores
Componentes
Ícones
Imagens
Navegação
📌 Status

Em desenvolvimento 🚧

O projeto está sendo desenvolvido por etapas, começando pela estrutura
de navegação e implementação visual das telas.

👨‍💻 Desenvolvimento

Projeto desenvolvido como estudo prático de desenvolvimento mobile com
React Native, TypeScript e Expo, utilizando um fluxo de desenvolvimento
baseado em design → implementação → testes → refinamento.

📄 Licença

Este projeto é destinado a fins de estudo e desenvolvimento.