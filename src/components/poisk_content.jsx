// src/components/poisk_content.jsx
import { useAnimals } from './animalContext'; // Добавляем импорт

function Poisk_content() {
  const { animals, loading } = useAnimals(); // Используем контекст
  
  // Используем реальное количество животных
  const animalCount = loading ? '...' : animals.length;

  return ( 
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-lg-8">
          <h1 className="display-5 fw-bold mb-3">Поиск животных</h1>
          <p className="lead mb-4">
            Найдите своего питомца или помогите животному обрести дом. 
            Используйте фильтры для точного поиска.
          </p>
         
        </div>
        <div className="col-lg-4 text-center">
          <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
               style={{width: 120, height: 120}}>
            <i className="bi bi-search text-white" style={{fontSize: '3rem'}} />
          </div>
          
        </div>
      </div>
    </div> 
  );
}

export default Poisk_content;