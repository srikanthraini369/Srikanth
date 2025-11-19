import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCategories, addSampleProductsToDatabase } from '../services/productService';
import './Home.css';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingProducts, setAddingProducts] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        console.log('Home.jsx - Fetched categories:', data);
        setCategories(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setCategories([]);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleCategoryClick = (category) => {
    navigate(`/products?category=${encodeURIComponent(category.id)}`);
  };

  const handleAddSampleProducts = async () => {
    setAddingProducts(true);
    try {
      const results = await addSampleProductsToDatabase();
      const successCount = results.filter(r => r.success).length;
      const failCount = results.filter(r => !r.success).length;

      alert(`Sample products added!\nSuccess: ${successCount}\nFailed: ${failCount}`);

      if (successCount > 0) {
        const data = await getCategories();
        setCategories(data);
      }
    } catch (error) {
      console.error('Error adding sample products:', error);
      alert('Failed to add sample products. Please check the console for details.');
    } finally {
      setAddingProducts(false);
    }
  };

  const categoryImages = {
    'Electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500',
    'Furniture': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
    'Clothing': 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500',
    'Books': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
    'Sports': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500',
    'Toys': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
    'Home & Kitchen': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    'Beauty & Personal Care': 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500',
    'Automotive': 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=500',
    'Grocery': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500',
  };

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to ShopMart</h1>
          <p className="hero-subtitle">Your One-Stop Shop for Everything</p>
          <div className="hero-animation">
            <div className="floating-icon">🛒</div>
            <div className="floating-icon delay-1">📱</div>
            <div className="floating-icon delay-2">💻</div>
            <div className="floating-icon delay-3">🎧</div>
          </div>

        </div>
      </section>

      <section className="categories-section">
        <div className="section-headers">
          <h2>Shop by Category</h2>
          <p>Explore our wide range of products</p>
        </div>

        {loading ? (
          <div className="loading">Loading categories...</div>
        ) : (
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div key={category.id} className="category-card" onClick={() => handleCategoryClick(category.name)} style={{ animationDelay: `${index * 0.1}s` }} >
                <div className="category-image-wrapper">
                  <img src={categoryImages[category.name]} alt={category.name} className="category-image" />
                
                </div>
                <h3 className="category-name">{category.name}</h3>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;


