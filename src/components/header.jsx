// src/components/header.jsx
import { Link } from 'react-router-dom'; 
import "../components/css/style.css";
import { useAnimals } from './animalContext';

function Header() {
  const { user, logoutUser } = useAnimals();
  
  const handleLogout = (e) => {
    e.preventDefault();
    
    if (window.confirm("Вы уверены, что хотите выйти?")) {
      logoutUser();
    }
  };

  return (         
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-heart-fill me-2" />Любимые питомцы
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Главная</Link> 
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/search">Поиск животных</Link> 
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/looking-for-home">Ищут хозяев</Link> 
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add-pet">Добавить объявление</Link> 
            </li>
          </ul>
          <div className="d-flex">
            {user ? (
              <>
                <div className="navbar-text text-light me-3 d-none d-md-block">
                  <i className="bi bi-person-circle me-1"></i>
                  {user.name || user.email}
                </div>
                <Link className="btn btn-outline-light me-2" to="/profile">
                  <i className="bi bi-person-circle me-2"></i>Личный кабинет
                </Link>
                <button 
                  className="btn btn-danger"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-2"></i>Выйти
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light me-2" to="/login">
                  <i className="bi bi-box-arrow-in-right me-2"></i>Войти
                </Link> 
                <Link className="btn btn-primary me-2" to="/register">
                  <i className="bi bi-person-plus me-2"></i>Регистрация
                </Link> 
                <Link className="btn btn-outline-light d-none d-md-inline-block" to="/profile">
                  <i className="bi bi-person-circle me-2"></i>Кабинет
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;