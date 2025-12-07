// src/components/poisk.jsx
import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

// Конфигурация API (замените на свой host)
const API_BASE_URL = 'http://pets.сделай.site/api';

// Районы Санкт-Петербурга
const districts = [
  "Адмиралтейский",
  "Василеостровский", 
  "Выборгский",
  "Калининский",
  "Кировский",
  "Колпинский",
  "Красногвардейский",
  "Красносельский",
  "Кронштадтский",
  "Курортный",
  "Московский",
  "Невский",
  "Петроградский",
  "Петродворцовый",
  "Приморский",
  "Пушкинский",
  "Фрунзенский",
  "Центральный"
];

function Poisk() {
  // Состояние для данных поиска
  const [searchData, setSearchData] = useState({
    district: '',
    kind: ''
  });
  
  // Состояние для результатов поиска
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Состояние для пагинации (по теории: не более 10 животных на странице)
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage] = useState(10);
  const [totalAnimals, setTotalAnimals] = useState(0);

  // Функция для выполнения поиска
  const performSearch = useCallback(async (page = 1) => {
    // Проверка по теории: хотя бы одно поле должно быть заполнено
    if (!searchData.district && !searchData.kind) {
      // Если оба поля пустые, показываем все животные
      // или можно не делать запрос, пока пользователь не введет данные
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Формируем параметры запроса
      const params = new URLSearchParams();
      
      // По теории: строгий поиск по району
      if (searchData.district) {
        params.append('district', searchData.district);
      }
      
      // По теории: нестрогий поиск по виду животного
      if (searchData.kind) {
        params.append('kind', searchData.kind);
      }
      
      // Пагинация
      params.append('page', page);
      
      const url = `${API_BASE_URL}/search/?${params.toString()}`;
      console.log('Выполняем запрос к:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      console.log('Статус ответа:', response.status);
      
      // По теории: статус 204 если нет результатов
      if (response.status === 204) {
        setAnimals([]);
        setTotalAnimals(0);
        setTotalPages(1);
        return;
      }
      
      if (!response.ok && response.status !== 204) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('Результат поиска:', result);
      
      // По теории: данные в result.data.orders
      const animalsData = result.data?.orders || [];
      
      setAnimals(animalsData);
      setTotalAnimals(animalsData.length);
      
      // Рассчитываем количество страниц для пагинации
      const calculatedTotalPages = Math.ceil(animalsData.length / perPage);
      setTotalPages(calculatedTotalPages || 1);
      
    } catch (err) {
      console.error('Ошибка поиска:', err);
      setError(err.message);
      
      // Для демонстрации используем моковые данные если API недоступен
      setAnimals(getMockAnimals());
      setTotalAnimals(3);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [searchData, perPage]);

  // Моковые данные для демонстрации
  const getMockAnimals = () => {
    return [
      {
        id: 1,
        name: "Мурзик",
        kind: "кошка",
        district: "Центральный",
        description: "Рыжий кот, найден в парке. Очень ласковый, приучен к лотку.",
        date: "2024-01-15",
        photos: null,
        phone: "+7 (911) 123-45-67",
        email: "finder@example.com",
        mark: "VL-0214"
      },
      {
        id: 2,
        name: "Барсик",
        kind: "кошка",
        district: "Приморский",
        description: "Черно-белый котенок, ищет заботливую семью.",
        date: "2024-01-10",
        photos: null,
        phone: "+7 (911) 234-56-78",
        email: "anna@example.com",
        mark: null
      },
      {
        id: 3,
        name: "Шарик",
        kind: "собака",
        district: "Василеостровский",
        description: "Дружелюбная собака среднего размера, любит детей.",
        date: "2024-01-05",
        photos: null,
        phone: "+7 (911) 345-67-89",
        email: "ivan@example.com",
        mark: "VL-1250"
      }
    ];
  };

  // Выполняем поиск при изменении данных или страницы
  useEffect(() => {
    performSearch(currentPage);
  }, [performSearch, currentPage]);

  // Обработчик изменения полей формы
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
    // Сбрасываем на первую страницу при изменении параметров поиска
    setCurrentPage(1);
  };

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(1); // Начинаем с первой страницы
    performSearch(1);
  };

  // Сброс фильтров
  const resetFilters = () => {
    setSearchData({
      district: '',
      kind: ''
    });
    setCurrentPage(1);
  };

  // Расчет отображаемых животных для текущей страницы
  const getCurrentPageAnimals = () => {
    if (animals.length <= perPage) {
      return animals;
    }
    
    const startIndex = (currentPage - 1) * perPage;
    const endIndex = startIndex + perPage;
    return animals.slice(startIndex, endIndex);
  };

  // Функция для отображения карточек животных
  const renderAnimalCards = () => {
    const currentAnimals = getCurrentPageAnimals();
    
    if (currentAnimals.length === 0) {
      return (
        <div className="col-12 text-center py-5">
          <i className="bi bi-search display-1 text-muted mb-4"></i>
          <h3>Животные не найдены</h3>
          <p className="text-muted mb-4">
            {searchData.district || searchData.kind 
              ? 'Попробуйте изменить параметры поиска' 
              : 'Введите параметры для поиска'}
          </p>
          {(searchData.district || searchData.kind) && (
            <button className="btn btn-primary" onClick={resetFilters}>
              <i className="bi bi-arrow-counterclockwise me-2"></i>
              Сбросить фильтры
            </button>
          )}
        </div>
      );
    }

    return currentAnimals.map((animal) => (
      <div className="col-md-6 col-lg-4 mb-4" key={animal.id}>
        <div className="card pet-card h-100 border-0 shadow-sm hover-shadow">
          {/* Изображение животного */}
          <div className="position-relative overflow-hidden rounded-top" style={{ height: 200 }}>
            {animal.photos ? (
              <img
                src={`${API_BASE_URL}/${animal.photos}`}
                className="w-100 h-100"
                alt={animal.name}
                style={{ objectFit: 'cover' }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                }}
              />
            ) : (
              <div className="w-100 h-100 bg-light d-flex align-items-center justify-content-center">
                <i className="bi bi-image text-muted" style={{ fontSize: '3rem' }}></i>
              </div>
            )}
          </div>

          <div className="card-body p-4">
            <div className="d-flex align-items-start mb-3">
              <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                <i className={`bi ${animal.kind === 'собака' ? 'bi-robot' : 'bi-heart'} text-primary`}></i>
              </div>
              <div>
                <h5 className="card-title mb-1">{animal.name}</h5>
                <div className="d-flex align-items-center">
                  <span className="badge bg-light text-dark me-2">
                    <i className="bi bi-tag me-1"></i>{animal.kind || 'Не указано'}
                  </span>
                  <span className="text-muted small">
                    <i className="bi bi-geo-alt me-1"></i>{animal.district || 'Не указано'}
                  </span>
                </div>
              </div>
            </div>

            {/* Описание */}
            <p className="card-text text-muted mb-4">
              {animal.description ? 
                (animal.description.length > 100 ? 
                  `${animal.description.substring(0, 100)}...` : 
                  animal.description) : 
                'Нет описания'
              }
            </p>

            {/* Дополнительная информация */}
            <div className="mb-3">
              {animal.mark && (
                <div className="d-flex align-items-center mb-2">
                  <i className="bi bi-qr-code text-primary me-2"></i>
                  <small className="text-muted">Клеймо: {animal.mark}</small>
                </div>
              )}
              <div className="d-flex align-items-center">
                <i className="bi bi-calendar text-primary me-2"></i>
                <small className="text-muted">{animal.date || 'Не указана'}</small>
              </div>
            </div>

            {/* Кнопка подробнее */}
            <div className="border-top pt-3">
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center">
                  <i className="bi bi-telephone text-primary me-2"></i>
                  <small className="text-muted">{animal.phone ? 'Контакты есть' : 'Без контактов'}</small>
                </div>
                <Link to={`/animal/${animal.id}`} className="btn btn-sm btn-outline-primary">
                  Подробнее
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    ));
  };

  // Пагинация
  const renderPagination = () => {
    if (totalPages <= 1) return null;
    
    return (
      <nav aria-label="Пагинация" className="mt-5">
        <ul className="pagination justify-content-center">
          {/* Кнопка "Назад" */}
          <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <i className="bi bi-chevron-left"></i> Назад
            </button>
          </li>
          
          {/* Номера страниц */}
          {[...Array(totalPages)].map((_, index) => {
            const pageNumber = index + 1;
            
            // Показываем только ближайшие страницы
            if (
              pageNumber === 1 || 
              pageNumber === totalPages ||
              (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
            ) {
              return (
                <li key={pageNumber} className={`page-item ${currentPage === pageNumber ? 'active' : ''}`}>
                  <button 
                    className="page-link" 
                    onClick={() => setCurrentPage(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                </li>
              );
            }
            
            // Многоточие для скрытых страниц
            if (
              (pageNumber === currentPage - 2 && currentPage > 3) ||
              (pageNumber === currentPage + 2 && currentPage < totalPages - 2)
            ) {
              return (
                <li key={`ellipsis-${pageNumber}`} className="page-item disabled">
                  <span className="page-link">...</span>
                </li>
              );
            }
            
            return null;
          })}
          
          {/* Кнопка "Вперед" */}
          <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
            <button 
              className="page-link" 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Вперед <i className="bi bi-chevron-right"></i>
            </button>
          </li>
        </ul>
        
        {/* Информация о текущей странице */}
        <div className="text-center mt-2 text-muted">
          Страница {currentPage} из {totalPages} • Найдено животных: {totalAnimals}
        </div>
      </nav>
    );
  };

  return (
    <div className="container py-5">
      <h2 className="section-title">Поиск животных</h2>
      
      {/* Форма поиска */}
      <div className="row mb-5">
        <div className="col-md-8 mx-auto">
          <div className="card shadow">
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  {/* Поле: Район */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="search-district" className="form-label">
                      <i className="bi bi-geo-alt me-2 text-primary"></i>
                      Район
                    </label>
                    <select 
                      className="form-select" 
                      id="search-district" 
                      name="district"
                      value={searchData.district}
                      onChange={handleInputChange}
                    >
                      <option value="">Все районы</option>
                      {districts.map((district, index) => (
                        <option key={index} value={district}>
                          {district}
                        </option>
                      ))}
                    </select>
                    <div className="form-text">Поиск по точному соответствию</div>
                  </div>
                  
                  {/* Поле: Вид животного */}
                  <div className="col-md-6 mb-3">
                    <label htmlFor="search-kind" className="form-label">
                      <i className="bi bi-tag me-2 text-primary"></i>
                      Вид животного
                    </label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="search-kind" 
                      name="kind" 
                      placeholder="Например: кошка, собака"
                      value={searchData.kind}
                      onChange={handleInputChange}
                    />
                    <div className="form-text">Поиск по частичному совпадению</div>
                  </div>
                </div>
                
                {/* Кнопки действия */}
                <div className="d-flex gap-2 mt-4">
                  <button type="submit" className="btn btn-primary flex-grow-1" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Поиск...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-search me-2"></i>Найти животных
                      </>
                    )}
                  </button>
                  
                  {(searchData.district || searchData.kind) && (
                    <button 
                      type="button" 
                      className="btn btn-outline-secondary"
                      onClick={resetFilters}
                    >
                      <i className="bi bi-x-circle me-2"></i>Сбросить
                    </button>
                  )}
                </div>
                
                {/* Информация о поиске по теории */}
                <div className="alert alert-info mt-3 mb-0">
                  <i className="bi bi-info-circle me-2"></i>
                  <strong>По теории:</strong> Для поиска нужно заполнить хотя бы одно поле.
                  Поиск по району - строгий, по виду животного - нестрогий.
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      
      {/* Статус поиска */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Загрузка...</span>
          </div>
          <p className="mt-3">Выполняется поиск животных...</p>
        </div>
      )}
      
      {error && (
        <div className="alert alert-warning">
          <i className="bi bi-exclamation-triangle me-2"></i>
          <strong>Внимание:</strong> {error}
          <div className="mt-2">
            Используются демонстрационные данные. Реальный API недоступен.
          </div>
        </div>
      )}
      
      {/* Результаты поиска */}
      {!loading && (
        <>
          {/* Заголовок результатов */}
          {(searchData.district || searchData.kind) && animals.length > 0 && (
            <div className="row mb-4">
              <div className="col-12">
                <h4>
                  Результаты поиска
                  {searchData.district && ` в районе "${searchData.district}"`}
                  {searchData.kind && ` по виду "${searchData.kind}"`}
                </h4>
              </div>
            </div>
          )}
          
          {/* Карточки животных */}
          <div className="row g-4">
            {renderAnimalCards()}
          </div>
          
          {/* Пагинация */}
          {renderPagination()}
          
          {/* Если нет параметров поиска */}
          {!searchData.district && !searchData.kind && animals.length === 0 && (
            <div className="text-center py-5">
              <div className="alert alert-light border">
                <i className="bi bi-search display-1 text-muted mb-4"></i>
                <h4>Введите параметры для поиска</h4>
                <p className="text-muted">
                  Заполните поля выше, чтобы найти животных по району или виду
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Poisk;