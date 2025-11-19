import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import './NavBar.css';

const NavBar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/home" className="navbar-logo">
          <span className="logo-text">ShopMart</span>
        </Link>

        {isAuthenticated && (
          <>
            <div className="navbar-links">
              <Link to="/home" className="nav-link">Home</Link>
              <Link to="/products" className="nav-link">Products</Link>
              <Link to="/cart" className="nav-link">
                Cart
                {getTotalItems() > 0 && (
                  <span className="cart-badge">{getTotalItems()}</span>
                )}
              </Link>
              <Link to="/orders" className="nav-link">Orders</Link>
            </div>

            <div className="navbar-user">
              <span className="user-name">Hi, {user?.fullName || 'User'}</span>
              <Link to="/profile" style={{ marginRight: '0.5rem', color: 'white' }}>
                <img src="https://www.pikpng.com/pngl/b/80-805068_my-profile-icon-blank-profile-picture-circle-clipart.png" style={{ width: '30px', height: '30px', borderRadius: '50%' }} />
                
              </Link>
              <button onClick={handleLogout} className="logout-btn" style={{ color: 'white' }}> Logout </button>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default NavBar;

