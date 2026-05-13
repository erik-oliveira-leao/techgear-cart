### 1. Configuração do ambiente:
```bash
npx create-react-app techgear-cart
cd techgear-cart
npm install redux react-redux
```
### 2. Criando a Store:

A Store é o local onde todo o estado global da aplicação será armazenado. Para criar a Store, siga os passos:

- Crie uma pasta chamada “redux” dentro da pasta “src”.
- Dentro da pasta “redux”, crie um arquivo chamado “store.js”:

### 3. Criando o Reducer:

O reducer será responsável por processar as ações e atualizar o estado da Store de acordo com essas ações.

- Dentro da pasta “redux”, crie um arquivo chamado “cartReducer.js”:

### 4. Criando as actions:

As actions definem quais operações serão realizadas na Store, como adicionar ou remover itens.

- Dentro da pasta “redux”, crie um arquivo chamado “cartActions.js”:

### 5. Conectando Redux ao React:

Para conectar o Redux à aplicação React, você precisa envolver o componente raiz com o Provider do react-redux, que disponibiliza a Store para toda a aplicação.

- No arquivo src/index.js, importe a Store e o Provider:

### 6. Criando o componente de carrinho (ShoppingCart)

Agora que temos a Store e o Reducer prontos, o próximo passo é criar o componente que interage com o estado da Store.

- No arquivo src/App.js, implemente o componente ShoppingCart:

### 7. Rodando a aplicação:

### Para verificar o funcionamento da aplicação:

- Execute o comando no terminal: npm start.
- Abra o navegador na URL http://localhost:3000 e verifique a interface.
- Clique em "Adicionar Laptop" para adicionar o item ao carrinho, e veja a lista ser atualizada. Use o botão "Remover" para retirar o item do carrinho.
