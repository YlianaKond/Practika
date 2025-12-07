// src/components/slider.jsx
import { useState, useEffect } from 'react';
import API_CONFIG from '../constants/api';
import "../components/css/style.css";

function Slider() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSliderData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.endpoints.SLIDER}`);
        
        if (!response.ok) {
          // Пробуем endpoint для пустого слайдера
          const emptyResponse = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.endpoints.SLIDER_EMPTY}`);
          if (emptyResponse.ok) {
            const emptyData = await emptyResponse.json();
            setSlides(emptyData.data?.pets || []);
            return;
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setSlides(result.data?.pets || []);
      } catch (err) {
        setError(err.message);
        console.error('Ошибка загрузки слайдера:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSliderData();
  }, []);

  // Если загрузка
  if (loading) {
    return (
      <div className="container py-5">
        <h2 className="section-title">Питомцы, которые нашли дом</h2>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Загрузка...</span>
          </div>
          <p className="mt-3">Загрузка историй успеха...</p>
        </div>
      </div>
    );
  }

  // Если ошибка
  if (error) {
    return (
      <div className="container py-5">
        <h2 className="section-title">Питомцы, которые нашли дом</h2>
        <div className="alert alert-warning">
          <i className="bi bi-exclamation-triangle me-2"></i>
          Не удалось загрузить истории успеха: {error}
        </div>
      </div>
    );
  }

  // Если нет слайдов
  if (slides.length === 0) {
    return null; // Согласно теории: "блок не отображается"
  }

  return ( 
    <div className="container py-5">
      <h2 className="section-title">Питомцы, которые нашли дом</h2>
      <div 
        id="success-stories-slider" 
        className="carousel slide" 
        data-bs-ride="carousel" 
        data-bs-interval="3000"
      >
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button 
              key={index}
              type="button" 
              data-bs-target="#success-stories-slider" 
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
            ></button>
          ))}
        </div>
        
        <div className="carousel-inner rounded shadow">
          {slides.map((slide, index) => (
            <div 
              key={slide.id || index}
              className={`carousel-item ${index === 0 ? "active" : ""}`}
              data-bs-interval="3000"
            >
              <div className="row align-items-center bg-light p-4">
                <div className="col-md-6">
                  <img 
                    src={slide.image || 'https://via.placeholder.com/600x400?text=No+Image'} 
                    className="d-block w-100 rounded" 
                    alt={slide.kind} 
                  />
                </div>
                <div className="col-md-6">
                  <div className="p-4">
                    <h3 className="text-primary">{slide.kind}</h3>
                    <p className="lead">{slide.description}</p>
                    <div className="d-flex align-items-center mt-4">
                      <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                           style={{width: 50, height: 50}}>
                        <i className="bi bi-heart-fill text-white" />
                      </div>
                      <div>
                        <strong>Нашёл дом!</strong>
                        <p className="mb-0 text-muted">Счастливая история</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Кнопки управления */}
        <button className="carousel-control-prev" type="button" data-bs-target="#success-stories-slider" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Предыдущий</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#success-stories-slider" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Следующий</span>
        </button>
      </div>
    </div>
  );
}

export default Slider;