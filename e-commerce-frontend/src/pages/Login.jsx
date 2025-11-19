import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { verifyUserCredentials } from '../services/authService';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({email: '', password: '',});
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); setError(''); };
  const handleSubmit = async (e) => { e.preventDefault(); setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const result = await verifyUserCredentials(formData.email, formData.password);
      console.log("Result:", result);

      if (!result.success) {
        setError(result.error);
        return;
      }

      login(result.user);
      console.log('User logged in:', result.user);
      navigate('/home');
    } catch (error) {
      setError('Login failed. Please try again.');
      console.error('Login error:', error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>Login</h1>
          <p>Welcome back!</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" required />
          </div>

          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="submit-btn"> Login </button>
        </form>

        <div className="login-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="link-btn"> Sign Up </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;


