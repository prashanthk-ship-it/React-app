import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Products.css';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
}

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const isAuth = localStorage.getItem('isAuthenticated');
    if (!isAuth) {
      navigate('/');
    }
  }, [navigate]);

  const products: Product[] = [
    { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 79.99, stock: 45, image: '🎧' },
    { id: 2, name: 'Smart Watch', category: 'Electronics', price: 199.99, stock: 23, image: '⌚' },
    { id: 3, name: 'Laptop Stand', category: 'Accessories', price: 34.99, stock: 67, image: '💻' },
    { id: 4, name: 'USB-C Cable', category: 'Accessories', price: 12.99, stock: 150, image: '🔌' },
    { id: 5, name: 'Bluetooth Speaker', category: 'Electronics', price: 49.99, stock: 89, image: '🔊' },
    { id: 6, name: 'Keyboard', category: 'Accessories', price: 89.99, stock: 34, image: '⌨️' },
    { id: 7, name: 'Mouse', category: 'Accessories', price: 29.99, stock: 120, image: '🖱️' },
    { id: 8, name: 'Webcam', category: 'Electronics', price: 69.99, stock: 56, image: '📷' },
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products-container">
      <Navbar />

      <div className="products-content">
        <div className="products-header">
          <div>
            <h1>Products Catalog</h1>
            <p>Browse and manage your product inventory</p>
          </div>
          <button className="add-product-button">+ Add New Product</button>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">{product.image}</div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <span className="product-category">{product.category}</span>
                <div className="product-details">
                  <div className="product-price">${product.price.toFixed(2)}</div>
                  <div className={`product-stock ${product.stock < 50 ? 'low-stock' : ''}`}>
                    {product.stock} in stock
                  </div>
                </div>
                <div className="product-actions">
                  <button className="btn-edit">Edit</button>
                  <button className="btn-delete">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-results">
            <p>No products found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
