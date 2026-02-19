import LoginForm from './components/LoginForm';
import BuggyComponent from './components/BuggyComponent';
import ErrorBoundary from './ErrorBoundary';

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Demo Error Boundary</h1>

      <div style={{ 
        backgroundColor: "#f3f2fd", 
        padding: "15px", 
        marginBottom: "20px", 
        color: "#333", 
      }}>
        <p>
          Error Boundary ловит ошибки в дочерних компонентах и показывает
          запасной UI вместо падения всего приложения.
        </p>
      </div>

      {/* 1. Обычный компонент без ошибок */}
      <div style={{ marginBottom: "30px" }}>
        <h2>1. Нормальная форма (работает всегда)</h2>
        <LoginForm />
      </div>

      {/* 2. Компонент, обёрнутый в Error Boundary */}
      <div style={{ marginBottom: "30px" }}>
        <h2>2. Компонент, который может сломаться</h2>
        <p>Нажмите кнопку ниже, чтобы увидеть Error Boundary в действии:</p>

        <ErrorBoundary>
          <BuggyComponent />
        </ErrorBoundary>

        <p style={{ fontSize: "14px", color: "#666", marginTop: "10px" }}>
          После нажатия кнопки компонент "упадёт", но вы увидите запасной UI,
          а не белую страницу с ошибкой.
        </p>
      </div>

      {/* 3. Ещё один BuggyComponent без Error Boundary */}
      <div style={{ marginBottom: "30px" }}>
        <h2>3. Что будет без Error Boundary?</h2>
        <p>Этот компонент НЕ обёрнут в Error Boundary:</p>

        {/* ВНИМАНИЕ: этот упадёт и остановит всё приложение! */}
        <BuggyComponent />
      </div>
    </div>
  );
}

export default App;