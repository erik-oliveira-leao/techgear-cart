import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from './redux/cartActions';

const products = [
  { id: 1, name: 'Laptop', price: 1500 },
  { id: 2, name: 'Headset', price: 250 },
  { id: 3, name: 'Mouse', price: 120 }
];

const App = () => {
  const cartItems = useSelector((state) => state.cartItems);
  const dispatch = useDispatch();

  const handleAddItem = (product) => {
    dispatch(addItem(product));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeItem(id));
  };

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div>
      <h1>Carrinho de Compras</h1>

      <div>
        <h2>Produtos</h2>
        {products.map((product) => (
          <button key={product.id} onClick={() => handleAddItem(product)}>
            Adicionar {product.name}
          </button>
        ))}
      </div>

      <div>
        <h2>Itens no carrinho</h2>
        {cartItems.length === 0 ? (
          <p>Seu carrinho está vazio.</p>
        ) : (
          <ul>
            {cartItems.map((item) => (
              <li key={item.id}>
                {item.name} - {item.quantity} x R${item.price}
                <button onClick={() => handleRemoveItem(item.id)}>Remover</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p>Total: R${totalPrice}</p>
    </div>
  );
};

export default App;

