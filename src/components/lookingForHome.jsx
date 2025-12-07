import { Link } from 'react-router-dom';
import { useAnimals } from './animalContext';
import img9 from "./image/foto9.jfif";

function LookingForHome() {
    const { animals, loading, error } = useAnimals();
    
    // Фильтруем животных, которые срочно ищут дом
    const urgentAnimals = animals.filter(animal => animal.urgent);

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Загрузка...</span>
                </div>
                <p className="mt-3">Загрузка животных...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    <h4>Ошибка загрузки</h4>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return ( 	
        <div className="container py-5">
            <div className="row align-items-center mb-5">
                <div className="col-lg-8">
                    <h1 className="display-5 fw-bold mb-3">Питомцы, которые ищут дом</h1>
                    <p className="lead mb-4">
                        Здесь собраны животные, которые ждут своих новых хозяев. 
                        Каждому из них нужна ваша забота и любовь.
                    </p>
                </div>
                <div className="col-lg-4 text-center">
                    <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                        style={{ width: 120, height: 120 }}>
                        <i className="bi bi-house-heart text-white" style={{ fontSize: '3rem' }} />
                    </div>
                    <h4>{urgentAnimals.length} животных</h4> 
                    <p className="text-muted">ждут новый дом</p>
                </div>
            </div>

            <div className="row">
                {urgentAnimals.slice(0, 6).map((animal, index) => (
                    <div className="col-md-6 col-lg-4 mb-4" key={animal.id || index}>
                        <div className="card pet-card h-100 position-relative">
                            {animal.urgent && (
                                <span className="badge bg-danger status-badge">СРОЧНО!</span>
                            )}
                            <img 
                                src={animal.photos ? `https://pets.сделай.site/${animal.photos}` : img9} 
                                className="card-img-top" 
                                alt={animal.name} 
                                style={{ height: 250, objectFit: 'cover' }} 
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = img9;
                                }}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{animal.name}</h5>
                                <p className="card-text">{animal.description?.substring(0, 100)}...</p>
                                <div className="pet-features mb-3">
                                    <div className="d-flex align-items-center mb-2">
                                        <span className="feature-icon">
                                            <i className="bi bi-geo-alt" />
                                        </span>
                                        <span>{animal.district} район</span>
                                    </div>
                                    <div className="d-flex align-items-center mb-2">
                                        <span className="feature-icon">
                                            <i className="bi bi-tag" />
                                        </span>
                                        <span>{animal.kind || animal.type}</span>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <span className="feature-icon">
                                            <i className="bi bi-calendar" />
                                        </span>
                                        <span>{animal.date && (new Date(animal.date).toLocaleDateString('ru-RU')) || animal.date}</span>
                                    </div>
                                </div>
                                <Link to={`/animal/${animal.id || index}`} className="btn btn-primary w-100">
                                    <i className="bi bi-info-circle me-1"></i>Подробнее
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
                
                {urgentAnimals.length === 0 && !loading && !error && (
                    <div className="col-12">
                        <div className="card text-center py-5">
                            <div className="card-body">
                                <i className="bi bi-check-circle text-success display-1 mb-3"></i>
                                <h3>Все животные нашли дом!</h3>
                                <p className="text-muted">Сейчас нет животных, которые срочно ищут хозяев.</p>
                                <Link to="/search" className="btn btn-outline-primary mt-2">
                                    Посмотреть всех животных
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default LookingForHome;