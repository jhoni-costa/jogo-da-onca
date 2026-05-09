# 🐆 Jogo da Onça

Uma mini-game de slot machine (caça-níquel) com temática brasileira, desenvolvido para oferecer uma experiência visual moderna e divertida.

## 🌟 Funcionalidades

- **Mecânica de Slot 3x3**: Grid clássico com 5 linhas de pagamento (horizontais e diagonais).
- **Temática Brasileira**: Símbolos baseados na fauna e flora do Brasil (Onça, Arara, Tucano, Capivara e Vitória-Régia).
- **Símbolo Coringa (Wild)**: A Onça atua como coringa, substituindo qualquer símbolo para completar uma linha vencedora.
- **Feedback Visual Dinâmico**: Overlays de vitória (incluindo Big Win) e mensagens de incentivo quando não há ganho.
- **Design Premium**: Interface baseada em Glassmorphism, com gradientes vibrantes, brilhos (glow) e animações suaves.
- **Controle de Apostas**: Sistema de ajuste de valor de aposta e acompanhamento de saldo em tempo real.

## 🛠️ Tecnologias Utilizadas

- **React 19**: Biblioteca principal para construção da interface.
- **Vite**: Ferramenta de build rápida e moderna.
- **CSS Vanilla**: Estilização personalizada com variáveis, animações e efeitos modernos de transparência.
- **Custom Hooks**: Lógica de jogo encapsulada para melhor organização e reutilização.

## 🚀 Como Executar o Projeto

1.  **Clone o repositório**:
    ```bash
    git clone [url-do-repositorio]
    ```

2.  **Instale as dependências**:
    ```bash
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento**:
    ```bash
    npm run dev
    ```

4.  **Acesse no navegador**:
    O Vite geralmente abrirá o projeto em `http://localhost:5173`.

## 📜 Regras do Jogo

- O objetivo é alinhar 3 símbolos iguais em uma das 5 linhas de pagamento.
- A **Onça** é o símbolo mais valioso e também o **Coringa** do jogo.
- Vitórias com valores altos (20x a aposta) disparam o efeito de **BIG WIN**.
- As linhas válidas são as 3 horizontais e as 2 diagonais.
- A aposta mínima é R$ 5,00 e a máxima é R$ 1.000,00.
- Este projeto é uma demonstração visual/educacional, sem dinheiro real.

## 💰 Tabela de Pagamento

Os valores abaixo são multiplicados pela aposta e pelo multiplicador ativo:

| Símbolo | Pagamento |
| --- | ---: |
| Onça | 500x |
| Mico | 100x |
| Arara | 50x |
| Boto | 25x |
| Tucano | 10x |
| Jacaré | 5x |
| Capivara | 2x |
| Tatu | 1x |
| Vitória-Régia | 0.5x |

## ✅ Qualidade

Execute os comandos abaixo antes de publicar mudanças:

```bash
npm run lint
npm run test
npm run build
```

---
Desenvolvido com ❤️ para a cultura brasileira.
