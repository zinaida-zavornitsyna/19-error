import { useState } from 'react';

function BuggyComponent() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Я сломался! Это демонстрационная ошибка.');
  }

  return (
    <div style={{ border: '2px solid red', padding: '10px', margin: '10px' }}>
      <h3>⚠️ Компонент с ошибкой (для демонстрации)</h3>
      <p>Этот компонент может сломаться по вашему желанию.</p>
     
      <button
        onClick={() => setShouldThrow(true)}
        style={{
          padding: '10px',
          backgroundColor: '#ff4444',
          color: 'white',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        🔥 Сломать этот компонент!
      </button>
     
      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
        После нажатия компонент "упадёт", но приложение продолжит работу
        благодаря Error Boundary
      </p>
    </div>
  );
}

export default BuggyComponent;