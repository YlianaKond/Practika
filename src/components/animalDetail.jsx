// src/components/AnimalDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function AnimalDetail() {
  const { id } = useParams();
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnimal = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://pets.сделай.site/api/pets/${id}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setAnimal(result.data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Ошибка загрузки животного:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnimal();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Загрузка...</span>
        </div>
        <p className="mt-3">Загрузка информации о животном...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          <h4>Ошибка!</h4>
          <p>{error}</p>
          <Link to="/search" className="btn btn-primary">
            Вернуться к поиску
          </Link>
        </div>
      </div>
    );
  }

  if (!animal) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-search display-1 text-muted mb-4"></i>
        <h3>Животное не найдено</h3>
        <Link to="/search" className="btn btn-primary mt-3">
          Вернуться к поиску
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-6">
          {animal.photos ? (
            <img
              src={`https://pets.сделай.site/${animal.photos}`}
              alt={animal.name}
              className="img-fluid rounded shadow"
              style={{ maxHeight: '500px', objectFit: 'cover' }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://via.placeholder.com/500x500?text=No+Image';
              }}
            />
          ) : (
            <div className="bg-light rounded d-flex align-items-center justify-content-center" 
                 style={{ height: '500px' }}>
              <i className="bi bi-image text-muted" style={{ fontSize: '5rem' }}></i>
            </div>
          )}
        </div>
        
        <div className="col-md-6">
          <div className="card border-0 shadow">
            <div className="card-body p-4">
              <h1 className="card-title mb-3">{animal.name}</h1>
              
              {animal.urgent && (
                <span className="badge bg-danger mb-3">
                  <i className="bi bi-exclamation-triangle me-1"></i>СРОЧНО!
                </span>
              )}
              
              <div className="mb-4">
                <h5><i className="bi bi-info-circle me-2"></i>Описание</h5>
                <p>{animal.description}</p>
              </div>
              
              <div className="row mb-4">
                <div className="col-md-6">
                  <h6><i className="bi bi-tag me-2"></i>Вид животного</h6>
                  <p className="text-muted">{animal.kind}</p>
                </div>
                <div className="col-md-6">
                  <h6><i className="bi bi-geo-alt me-2"></i>Район</h6>
                  <p className="text-muted">{animal.district}</p>
                </div>
              </div>
              
              <div className="row mb-4">
                <div className="col-md-6">
                  <h6><i className="bi bi-calendar me-2"></i>Дата</h6>
                  <p className="text-muted">{animal.date}</p>
                </div>
                <div className="col-md-6">
                  <h6><i className="bi bi-telephone me-2"></i>Телефон</h6>
                  <p className="text-muted">{animal.phone}</p>
                </div>
              </div>
              
              {animal.mark && (
                <div className="mb-4">
                  <h6><i className="bi bi-qr-code me-2"></i>Клеймо/Чип</h6>
                  <p className="text-muted">{animal.mark}</p>
                </div>
              )}
              
              <div className="d-grid gap-2">
                <a href={`tel:${animal.phone}`} className="btn btn-primary btn-lg">
                  <i className="bi bi-telephone me-2"></i>Позвонить
                </a>
                <Link to="/search" className="btn btn-outline-primary">
                  <i className="bi bi-arrow-left me-2"></i>Назад к поиску
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimalDetail;