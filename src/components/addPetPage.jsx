import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnimals } from './animalContext';

function AddPetPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    kind: '',
    district: '',
    mark: '',
    description: '',
    photos: null
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { addAnimal, refreshAnimals } = useAnimals();

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === 'file') {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Создаем FormData для отправки файлов
      const formDataToSend = new FormData();
      
      // Добавляем текстовые поля
      Object.keys(formData).forEach(key => {
        if (key !== 'photos' && formData[key]) {
          formDataToSend.append(key, formData[key]);
        }
      });
      
      // Добавляем файлы
      if (formData.photos) {
        formDataToSend.append('photos', formData.photos);
      }

      const API_URL = 'https://pets.сделай.site/api/pets';
      const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formDataToSend,
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        // Обновляем список животных в контексте
        await refreshAnimals();
        
        alert('Объявление успешно добавлено!');
        navigate('/search');
      } else {
        setError(result.error || result.message || 'Ошибка при добавлении объявления');
      }
    } catch (err) {
      console.error('Ошибка:', err);
      setError('Произошла ошибка сети. Попробуйте снова.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow">
            <div className="card-body p-5">
              <h2 className="card-title text-center mb-4">Добавить информацию о найденном животном</h2>
              
              <div className="alert alert-info">
                <h6 className="alert-heading"><i className="bi bi-info-circle me-2" />Информация о фотографиях:</h6>
                <p className="mb-0">Поддерживаемые форматы: <strong>JPG, JPEG, PNG</strong></p>
              </div>

              {error && (
                <div className="alert alert-danger">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} encType="multipart/form-data">
                {/* ... остальная форма такая же как в Info.jsx ... */}
                
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Отправка...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-cloud-upload me-2" />Добавить объявление
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddPetPage;