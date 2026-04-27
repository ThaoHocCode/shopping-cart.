import { useSelector, useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeFromCart } from '../features/cartSlice';

const Cart = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cartItems.map(item => (
        <div key={item.id} style={{ borderBottom: '1px solid #ddd', padding: '5px' }}>
          <h4>{item.name}</h4>
          <p>Price: ${item.price} | Total: ${item.price * item.quantity}</p>
          <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
          <span> {item.quantity} </span>
          <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
          <button onClick={() => dispatch(removeFromCart(item.id))} style={{ color: 'red' }}>Remove</button>
        </div>
      ))}
      <hr />
      <h3>Summary</h3>
      <p>Total Items: {totalItems}</p>
      <p>Total Price: ${totalPrice}</p>
    </div>
  );
};

export default Cart;