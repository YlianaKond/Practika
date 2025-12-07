// src/components/registr.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAnimals } from './animalContext';

function Registr() {
  const [formData, setFormData] = useState({
  "name": "Иван",
  "phone": "89111234567",      // Только цифры
  "email": "test@example.com", // Обязательно
  "password": "Password123",
  "password_confirmation": "Password123",
  "confirm": 1                 // 0 или 1
});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { registerUser } = useAnimals();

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

    // Валидация
    if (formData.password !== formData.password_confirmation) {
      setError('Пароль и подтверждение не совпадают.');
      return;
    }
    
    if (!formData.confirm) {
      setError('Необходимо согласиться с правилами использования сервиса.');
      return;
    }

    setLoading(true);

    try {
      const result = await registerUser({
        name: formData.name,
        phone: formData.phone.replace(/\D/g, ''), // Только цифры
        email: formData.email,
        password: formData.password,
        password_confirmation: formData.password_confirmation
      });
      
      if (result.success) {
        alert('Регистрация и вход прошли успешно!');
        navigate('/profile');
      } else {
        setError(result.error || 'Ошибка регистрации');
      }
    } catch (err) {
      setError('Произошла ошибка. Попробуйте снова.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return ( 
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style={{width: 80, height: 80}}>
                  <i className="bi bi-person-plus text-white" style={{fontSize: '2rem'}} />
                </div>
                <h2 className="card-title">Регистрация</h2>
                <p className="text-muted">Создайте аккаунт для добавления объявлений</p>
              </div>
              
              {error && (
                <div className="alert alert-danger">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="register-name" className="form-label fw-medium">Имя *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-person text-secondary" />
                      </span>
                      <input 
                        type="text" 
                        className="form-control border-start-0" 
                        id="register-name" 
                        name="name" 
                        placeholder="Введите ваше имя" 
                        value={formData.name}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label htmlFor="register-phone" className="form-label fw-medium">Телефон *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-telephone text-secondary" />
                      </span>
                      <input 
                        type="tel" 
                        className="form-control border-start-0" 
                        id="register-phone" 
                        name="phone" 
                        placeholder="89111234567" 
                        value={formData.phone}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="register-email" className="form-label fw-medium">Email *</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-end-0">
                      <i className="bi bi-envelope text-secondary" />
                    </span>
                    <input 
                      type="email" 
                      className="form-control border-start-0" 
                      id="register-email" 
                      name="email" 
                      placeholder="your@email.com" 
                      value={formData.email}
                      onChange={handleInputChange}
                      required 
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="register-password" className="form-label fw-medium">Пароль *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-lock text-secondary" />
                      </span>
                      <input 
                        type="password" 
                        className="form-control border-start-0" 
                        id="register-password" 
                        name="password" 
                        placeholder="Не менее 7 символов" 
                        value={formData.password}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label htmlFor="register-password-confirmation" className="form-label fw-medium">Подтверждение пароля *</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-end-0">
                        <i className="bi bi-lock-fill text-secondary" />
                      </span>
                      <input 
                        type="password" 
                        className="form-control border-start-0" 
                        id="register-password-confirmation" 
                        name="password_confirmation" 
                        placeholder="Повторите пароль" 
                        value={formData.password_confirmation}
                        onChange={handleInputChange}
                        required 
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="form-check">
                    <input 
                      type="checkbox" 
                      className="form-check-input" 
                      id="register-confirm" 
                      name="confirm" 
                      checked={formData.confirm}
                      onChange={handleInputChange}
                      required 
                    />
                    <label className="form-check-label" htmlFor="register-confirm">
                      Я согласен(а) с правилами использования сервиса *
                    </label>
                  </div>
                </div>

                <div className="d-grid mb-4">
                  <button type="submit" className="btn btn-primary btn-lg py-3" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Регистрация...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-person-check me-2" />Зарегистрироваться
                      </>
                    )}
                  </button>
                </div>
                
                <div className="text-center">
                  <p className="text-muted">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div> 
  );
}

export default Registr;