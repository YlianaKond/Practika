import img5 from "../components/image/foto5.jfif";
import "../components/css/style.css";
import { Link } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import API_CONFIG from '../constants/api';
function Component1() {
   const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Функция debounce
  const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  };

  const fetchSuggestions = useCallback(async (query) => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.endpoints.QUICK_SEARCH}?query=${encodeURIComponent(query)}`
      );

      if (response.status === 204) {
        setSuggestions([]);
        return;
      }

      const result = await response.json();
      const orders = result.data?.orders || [];
      
      const uniqueSuggestions = orders
        .slice(0, 5) // Ограничиваем 5 подсказками
        .map(order => ({
          id: order.id,
          text: order.description?.substring(0, 50) + '...',
          kind: order.kind
        }));
      
      setSuggestions(uniqueSuggestions);
    } catch (error) {
      console.error('Ошибка поиска:', error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedFetchSuggestions = useCallback(
    debounce(fetchSuggestions, 1000),
    [fetchSuggestions]
  );

  useEffect(() => {
    debouncedFetchSuggestions(searchQuery);
  }, [searchQuery, debouncedFetchSuggestions]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    navigate(`/animal/${suggestion.id}`);
  };

  return (
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h1 className="display-4 fw-bold mb-4">Помогаем питомцам вернуться домой</h1>
          <p className="lead mb-4">Сервис для поиска потерянных домашних животных</p>
          
          {/* Быстрый поиск с debounce */}
          <div className="search-container position-relative">
            <div className="input-group input-group-lg">
              <input 
                type="text" 
                className="form-control" 
                id="quickSearch" 
                placeholder="Начните вводить описание животного..." 
                aria-label="Поиск животных"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              <button 
                className="btn btn-primary" 
                type="button" 
                id="searchButton"
                onClick={handleSearch}
              >
                <i className="bi bi-search" />
              </button>
            </div>
            
            {/* Подсказки */}
            {suggestions.length > 0 && (
              <div className="search-suggestions card position-absolute w-100 mt-1 shadow">
                <div className="card-body p-2">
                  {suggestions.map(suggestion => (
                    <div 
                      key={suggestion.id}
                      className="suggestion-item p-2 hover-bg-light rounded cursor-pointer"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      <div className="d-flex align-items-center">
                        <span className="badge bg-info me-2">{suggestion.kind}</span>
                        <span>{suggestion.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {searchQuery.length > 0 && searchQuery.length < 3 && (
              <div className="form-text mt-1">
                Введите не менее 3 символов для поиска
              </div>
            )}
            
            {loading && (
              <div className="position-absolute end-0 top-50 translate-middle-y me-3">
                <div className="spinner-border spinner-border-sm text-primary" role="status">
                  <span className="visually-hidden">Загрузка...</span>
                </div>
              </div>
            )}
          </div>
          
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link className="btn btn-light btn-lg px-4" to="/add-pet"> 
              <i className="bi bi-plus-circle me-2" />Добавить объявление
            </Link>
            <Link className="btn btn-primary btn-lg" to="/search">Смотреть всех животных</Link>
          </div>
        </div>
        <div className="col-lg-6 text-center">
          <img src={img5} className="img-fluid rounded shadow" alt="Счастливые питомцы" />
        </div>
      </div>
    </div>);
}

export default Component1;