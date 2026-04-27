import ProductList from './components/ProductList';
import Cart from './components/Cart';

function App() {
  return (
    <div style={{ display: 'flex', gap: '50px', padding: '20px' }}>
      <div style={{ flex: 1 }}>
        <ProductList />
      </div>
      <div style={{ flex: 1 }}>
        <Cart />
      </div>
    </div>
  );
}

export default App;