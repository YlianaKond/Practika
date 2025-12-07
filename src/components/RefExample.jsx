// src/components/RefExample.jsx
import React, { useRef } from 'react';

function RefExample() {
  const inputRef = useRef();
  const countRef = useRef(0);

  const handleClick = () => {
    // Пример 1: Фокус на input
    inputRef.current.focus();
    
    // Пример 2: Счетчик без перерисовки
    countRef.current += 1;
    console.log(`Количество кликов: ${countRef.current}`);
    
    // Пример 3: Получение значения
    alert(`Введенное значение: ${inputRef.current.value}`);
  };

  return (
    <div className="container py-5">
      <h2 className="section-title">Пример использования useRef</h2>
      <div className="card">
        <div className="card-body">
          <div className="mb-3">
            <label htmlFor="refInput" className="form-label">Поле для демонстрации useRef:</label>
            <input 
              type="text" 
              className="form-control" 
              id="refInput" 
              ref={inputRef}
              placeholder="Введите текст"
            />
          </div>
          <button className="btn btn-primary" onClick={handleClick}>
            <i className="bi bi-cursor me-2"></i>
            Фокус + показать значение
          </button>
          <div className="mt-3 text-muted small">
            <i className="bi bi-info-circle me-1"></i>
            useRef сохраняет значение между рендерами без перерисовки компонента
          </div>
        </div>
      </div>
    </div>
  );
}

export default RefExample;