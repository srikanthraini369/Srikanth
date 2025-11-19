import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './NotFound.css';

const NotFound = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleBack = () => {
    if (isAuthenticated) {
      navigate('/home');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="not-found-icon">404</div>
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <button onClick={handleBack} className="back-btn">
          {isAuthenticated ? 'Go to Home' : 'Go to Login'}
        </button>
      </div>
    </div>
  );
};

export default NotFound;


