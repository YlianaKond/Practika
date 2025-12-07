// src/components/EndpointDiscovery.jsx
import { useState } from 'react';

function EndpointDiscovery() {
  const [discovering, setDiscovering] = useState(false);
  const [results, setResults] = useState([]);
  const [methods, setMethods] = useState({});

  // Список возможных endpoint'ов для проверки
  const endpointsToCheck = [
    '/api/register',
    '/api/login', 
    '/api/logout',
    '/api/users',
    '/api/users/register',
    '/api/auth/register',
    '/api/auth/login',
    '/api/signup',
    '/api/signin',
    '/api/pets',
    '/api/animals',
    '/api/profile',
    '/api/user/profile'
  ];

  // HTTP методы для проверки
  const httpMethods = ['GET', 'POST', 'PUT', 'DELETE'];

  const discoverEndpoints = async () => {
    setDiscovering(true);
    setResults([]);
    setMethods({});

    const baseUrl = 'https://pets.сделай.site';
    const discovered = [];

    for (const endpoint of endpointsToCheck) {
      const url = baseUrl + endpoint;
      const endpointResults = [];

      for (const method of httpMethods) {
        try {
          const response = await fetch(url, {
            method: method,
            headers: {
              'Accept': 'application/json',
            },
            ...(method === 'POST' || method === 'PUT' ? {
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ test: 'data' })
            } : {})
          });

          endpointResults.push({
            method,
            status: response.status,
            ok: response.ok,
            exists: response.status !== 404 && response.status !== 405
          });
        } catch (error) {
          endpointResults.push({
            method,
            status: 'ERROR',
            ok: false,
            exists: false,
            error: error.message
          });
        }

        // Небольшая пауза между запросами
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      const supportedMethods = endpointResults
        .filter(r => r.exists)
        .map(r => r.method);

      if (supportedMethods.length > 0) {
        discovered.push({
          endpoint,
          url,
          supportedMethods,
          results: endpointResults
        });

        setMethods(prev => ({
          ...prev,
          [endpoint]: supportedMethods
        }));
      }

      setResults([...discovered]);
    }

    setDiscovering(false);
  };

  return (
    <div className="container py-5">
      <h2>Обнаружение endpoint'ов API</h2>
      <p className="text-muted">Проверяем доступные endpoint'ы на сервере</p>
      
      <button 
        className="btn btn-primary mb-4"
        onClick={discoverEndpoints}
        disabled={discovering}
      >
        {discovering ? 'Обнаружение...' : 'Начать обнаружение'}
      </button>

      {results.length > 0 && (
        <div className="card mb-4">
          <div className="card-header">
            <h5 className="mb-0">Найденные endpoint'ы:</h5>
          </div>
          <div className="card-body">
            <ul className="list-group">
              {results.map((item, index) => (
                <li key={index} className="list-group-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{item.endpoint}</strong>
                      <div className="text-muted small">{item.url}</div>
                    </div>
                    <div>
                      {item.supportedMethods.map(method => (
                        <span 
                          key={method} 
                          className={`badge me-1 ${
                            method === 'GET' ? 'bg-primary' :
                            method === 'POST' ? 'bg-success' :
                            method === 'PUT' ? 'bg-warning' :
                            method === 'DELETE' ? 'bg-danger' : 'bg-secondary'
                          }`}
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Показать конкретные рекомендации для регистрации */}
      {Object.keys(methods).length > 0 && (
        <div className="alert alert-info">
          <h5>Рекомендации для регистрации:</h5>
          {methods['/api/register'] && methods['/api/register'].includes('POST') ? (
            <p>✅ Используйте <code>POST /api/register</code></p>
          ) : methods['/api/users'] && methods['/api/users'].includes('POST') ? (
            <p>✅ Используйте <code>POST /api/users</code></p>
          ) : methods['/api/auth/register'] && methods['/api/auth/register'].includes('POST') ? (
            <p>✅ Используйте <code>POST /api/auth/register</code></p>
          ) : (
            <p>❌ Не найден endpoint для регистрации. Возможно:</p>
          )}
          <ul>
            <li>API может не поддерживать регистрацию через endpoint'ы</li>
            <li>Проверьте документацию API</li>
            <li>Используйте тестовые учетные данные для входа</li>
          </ul>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Проверка вручную через браузер:</h5>
        </div>
        <div className="card-body">
          <p>Попробуйте открыть эти ссылки в браузере:</p>
          <ul>
            <li><a href="https://pets.сделай.site/api" target="_blank" rel="noreferrer">https://pets.сделай.site/api</a> - корневой endpoint</li>
            <li><a href="https://pets.сделай.site/api/pets" target="_blank" rel="noreferrer">https://pets.сделай.site/api/pets</a> - список животных (должен работать)</li>
            <li><a href="https://pets.сделай.site/api/users" target="_blank" rel="noreferrer">https://pets.сделай.site/api/users</a> - пользователи</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default EndpointDiscovery;