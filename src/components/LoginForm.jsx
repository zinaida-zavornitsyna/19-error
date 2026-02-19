import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

// Функция имитации API запроса
const mockApiRequest = async (data) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.3) {
        reject(new Error('Сервер временно недоступен'));
      } else {
        resolve({ success: true, data });
      }
    }, 1500);
  });
};

function LoginForm() {
  const [credentials, setCredentials, clearCredentials] = useLocalStorage('credentials', {
    login: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!credentials.login.trim()) {
      newErrors.login = 'Логин не может быть пустым';
    }

    if (!credentials.password.trim()) {
      newErrors.password = 'Пароль не может быть пустым';
    } else if (credentials.password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);
    setStatus({ type: 'info', message: 'Отправка данных...' });

    try {
      const response = await mockApiRequest(credentials);
      setStatus({ type: 'success', message: '✅ Успешный вход!' });
      console.log('Успех:', response);
    } catch (error) {
      setStatus({ type: 'error', message: `❌ ${error.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginChange = (e) => {
    setCredentials({
      ...credentials,
      login: e.target.value
    });
  };

  const handlePasswordChange = (e) => {
    setCredentials({
      ...credentials,
      password: e.target.value
    });
  };

  const handleLogout = () => {
    clearCredentials();
    setStatus({ type: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Логин:</label>
        <input
          type="text"
          value={credentials.login}
          onChange={handleLoginChange}
          disabled={isLoading}
          style={{ borderColor: errors.login ? 'red' : undefined }}
        />
        {errors.login && <span style={{ color: 'red' }}>{errors.login}</span>}
      </div>
      <div>
        <label>Пароль:</label>
        <input
          type="password"
          value={credentials.password}
          onChange={handlePasswordChange}
          disabled={isLoading}
          style={{ borderColor: errors.password ? 'red' : undefined }}
        />
        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
      </div>
      
      {status.message && (
        <div style={{ 
          color: status.type === 'error' ? 'red' : status.type === 'success' ? 'green' : 'blue',
          margin: '10px 0'
        }}>
          {status.message}
        </div>
      )}
      
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Отправка...' : 'Войти'}
      </button>
      <button type="button" onClick={handleLogout} disabled={isLoading}>
        Выйти (очистить)
      </button>
    </form>
  );
}

export default LoginForm;