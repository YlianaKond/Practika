// src/components/ApiTest.jsx
import { useState, useEffect } from 'react';

function ApiTest() {
  const [apiStatus, setApiStatus] = useState('Проверяем...');
  const [endpoints, setEndpoints] = useState([]);

  useEffect(() => {
    const testEndpoints = async () => {
      const endpointsToTest = [
        { url: 'https://pets.сделай.site/api', method: 'GET', name: 'Базовый API' },
        { url: 'https://pets.сделай.site/api/pets', method: 'GET', name: 'Список животных' },
        { url: 'https://pets.сделай.site/api/users', method: 'GET', name: 'Пользователи' },
        { url: 'https://pets.сделай.site/api/register', method: 'POST', name: 'Регистрация' },
        { url: 'https://pets.сделай.site/api/login', method: 'POST', name: 'Вход' },
      ];

      const results = [];

      for (const endpoint of endpointsToTest) {
        try {
          const startTime = Date.now();
          const response = await fetch(endpoint.url, {
            method: endpoint.method,
            headers: {
              'Content-Type': 'application/json',
            },
            ...(endpoint.method === 'POST' ? { 
              body: JSON.stringify({ test: 'data' }) 
            } : {})
          });
          const endTime = Date.now();
          
          results.push({
            name: endpoint.name,
            url: endpoint.url,
            method: endpoint.method,
            status: response.status,
            time: endTime - startTime,
            ok: response.ok,
            error: null
          });
        } catch (error) {
          results.push({
            name: endpoint.name,
            url: endpoint.url,
            method: endpoint.method,
            status: 'ERROR',
            time: null,
            ok: false,
            error: error.message
          });
        }
      }

      setEndpoints(results);
      
      // Проверяем общий статус
      const workingEndpoints = results.filter(r => r.ok);
      if (workingEndpoints.length > 0) {
        setApiStatus(`Работает ${workingEndpoints.length}/${results.length} endpoint'ов`);
      } else {
        setApiStatus('API недоступен. Возможно, проблема с CORS или сервер не отвечает.');
      }
    };

    testEndpoints();
  }, []);

  return (
    <div className="container py-5">
      <h2>Тест подключения к API</h2>
      <div className="alert alert-info">
        <h4>Статус: {apiStatus}</h4>
        <p className="mb-0">API: https://pets.сделай.site/</p>
      </div>
      
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Название</th>
              <th>URL</th>
              <th>Метод</th>
              <th>Статус</th>
              <th>Время (мс)</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {endpoints.map((endpoint, index) => (
              <tr key={index}>
                <td>{endpoint.name}</td>
                <td>
                  <code>{endpoint.url}</code>
                </td>
                <td>
                  <span className={`badge ${endpoint.method === 'GET' ? 'bg-primary' : 'bg-success'}`}>
                    {endpoint.method}
                  </span>
                </td>
                <td>
                  <span className={`badge ${endpoint.ok ? 'bg-success' : 'bg-danger'}`}>
                    {endpoint.status}
                  </span>
                </td>
                <td>{endpoint.time || '—'}</td>
                <td>
                  {endpoint.ok ? (
                    <span className="text-success">✓ Работает</span>
                  ) : (
                    <span className="text-danger">
                      ✗ Ошибка: {endpoint.error || 'Неизвестная ошибка'}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4">
        <h4>Рекомендации:</h4>
        <ul>
          <li>Если все endpoint'ы показывают ошибку CORS, сервер может быть недоступен</li>
          <li>Попробуйте открыть <a href="https://pets.сделай.site/api/pets" target="_blank" rel="noreferrer">https://pets.сделай.site/api/pets</a> в браузере</li>
          <li>Если открывается в браузере, но не работает из кода - это CORS политика</li>
        </ul>
      </div>
    </div>
  );
}

export default ApiTest;