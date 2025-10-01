# 🎯 Contador com Limite Personalizado

Um contador interativo desenvolvido em React que permite ao usuário definir valores inicial e máximo, com controles de incremento e decremento.

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como exercício prático para consolidar conceitos fundamentais do React, incluindo gerenciamento de estado com hooks e manipulação de eventos.

## ✨ Funcionalidades

- ✅ Definir valor inicial personalizado via input
- ✅ Definir valor máximo personalizado via input
- ✅ Aumentar o contador com botão `+`
- ✅ Diminuir o contador com botão `-`
- ✅ Exibir mensagem de alerta quando o valor máximo é atingido
- ✅ Desabilitar botões quando os limites são alcançados
- ✅ Interface responsiva e intuitiva

## 🚀 Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool e dev server rápido
- **CSS3** - Estilização com gradientes e animações
- **JavaScript ES6+** - Lógica e funcionalidades

## 🎓 Conceitos Aplicados

- `useState` - Hook para gerenciamento de estado
- Eventos `onClick` - Manipulação de cliques em botões
- Eventos `onChange` - Captura de mudanças em inputs
- Renderização condicional - Exibição do alerta
- Disabled state - Controle de habilitação de botões

## 📦 Como Executar o Projeto

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/DevAlex-full/contador-com-limite.git
```

2. Entre na pasta do projeto:
```bash
cd contador-com-limite
```

3. Instale as dependências:
```bash
npm install
```

4. Execute o projeto:
```bash
npm run dev
```

5. Acesse no navegador:
```
http://localhost:5173
```

## 🎨 Estrutura do Projeto

```
contador-com-limite/
│
├── src/
│   ├── App.jsx          # Componente principal com toda a lógica
│   ├── App.css          # Estilos do componente
│   └── main.jsx         # Ponto de entrada da aplicação
│
├── public/
├── index.html
├── package.json
└── README.md
```

## 💡 Como Usar

1. **Defina o valor inicial** - Digite o número de partida no campo "Valor Inicial"
2. **Defina o valor máximo** - Digite o limite no campo "Valor Máximo"
3. **Clique em "Definir Valores"** - Para aplicar as configurações
4. **Use os botões `-` e `+`** - Para decrementar ou incrementar o contador
5. **Observe o alerta** - Aparecerá quando você atingir o limite máximo

## 🖼️ Preview

O contador possui:
- Design moderno com gradiente roxo
- Card centralizado com sombra elegante
- Inputs estilizados com feedback visual
- Botões coloridos (vermelho para diminuir, verde para aumentar)
- Alerta amarelo quando atinge o limite

## 📝 Aprendizados

Este projeto me ajudou a compreender melhor:
- Gerenciamento de múltiplos estados no React
- Validação de limites em tempo real
- Controle de estados de componentes (enabled/disabled)
- Renderização condicional baseada em estados
- Boas práticas de organização de código React

## 🤝 Contribuições

Contribuições são sempre bem-vindas! Sinta-se à vontade para abrir issues ou enviar pull requests.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido por **Alex** - [DevAlex-full](https://github.com/DevAlex-full)

---

⭐ Se este projeto te ajudou de alguma forma, considere dar uma estrela no repositório!
