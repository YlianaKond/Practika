// src/components/login.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAnimals } from './animalContext';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { loginUser } = useAnimals();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Заполните все поля');
      return;
    }

    setLoading(true);

    try {
      const result = await loginUser({
        email: formData.email,
        password: formData.password,
        remember: formData.remember
      });
      
      if (result.success) {
        navigate('/profile');
      } else {
        const errorMsg = typeof result.error === 'string' 
          ? result.error 
          : JSON.stringify(result.error);
        setError(errorMsg || 'Неверный email или пароль');
      }
    } catch (err) {
      console.error('Ошибка входа:', err);
      setError('Произошла ошибка. Попробуйте снова.');
    } finally {
      setLoading(false);
    }
  };

  // Демо-вход для тестирования
  const handleDemoLogin = () => {
    const demoUser = {
      email: "demo@example.com",
      token: "demo_token_" + Date.now(),
      name: "Демо Пользователь"
    };
    
    localStorage.setItem('authToken', demoUser.token);
    localStorage.setItem('userData', JSON.stringify(demoUser));
    
    alert('Вход в демо-режим успешен!');
    window.location.href = '/profile';
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body p-5">
              
              <div className="text-center mb-4">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                  style={{width: 80, height: 80}}>
                  <i className="bi bi-person-fill text-white" style={{fontSize: '2rem'}} />
                </div>
                <h2 className="card-title">Вход в личный кабинет</h2>
              </div>
              
              {error && (
                <div className="alert alert-danger">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}
              
              <div className="alert alert-info">
                <h6 className="alert-heading"><i className="bi bi-info-circle me-2" />Тестовые данные:</h6>
                <p className="mb-1">Создайте пользователя через регистрацию</p>
                <p className="mb-0">Или используйте демо-режим</p>
              </div>
              
              <form onSubmit={handleSubmit}>
                
                <div className="mb-3">
                  <label htmlFor="emailInput" className="form-label">Email *</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      type="email"
                      className="form-control"
                      id="emailInput"
                      name="email"
                      placeholder="Введите email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="passwordInput" className="form-label">Пароль *</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-lock"></i>
                    </span>
                    <input
                      type="password"
                      className="form-control"
                      id="passwordInput"
                      name="password"
                      placeholder="Введите пароль"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="form-check mb-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="rememberCheck"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="rememberCheck">
                    Запомнить меня
                  </label>
                </div>
                
                <div className="d-grid mb-3">
                  <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Вход...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-box-arrow-in-right me-2" />Войти
                      </>
                    )}
                  </button>
                </div>
                
                <div className="d-grid">
                  <button 
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={handleDemoLogin}
                  >
                    <i className="bi bi-play-circle me-2"></i>
                    Войти в демо-режим
                  </button>
                </div>
              </form>
              
              <div className="text-center mt-4">
                <p className="text-muted mb-2">Еще нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;