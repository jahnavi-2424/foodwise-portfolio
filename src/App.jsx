import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PortfolioNavbar from './components/navbar/PortfolioNavbar.jsx';
import FoodWiseNavbar from './components/navbar/FoodWiseNavbar.jsx';
import Toast from './components/Toast.jsx';
import Portfolio from './pages/Portfolio.jsx';
import FoodWiseApp from './pages/FoodWiseApp.jsx';
import { loadFromStorage, saveToStorage } from './utils/storage.js';

function App() {
  const [theme, setTheme] = useState(loadFromStorage('foodwise-theme', 'light'));
  const [toast, setToast] = useState({ visible: false, message: '' });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveToStorage('foodwise-theme', theme);
  }, [theme]);

  const showToast = (message) => {
    setToast({ visible: true, message });
    window.setTimeout(() => setToast({ visible: false, message: '' }), 2600);
  };

  const layoutClass = useMemo(
    () => 'min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-300',
    []
  );

  return (
    <BrowserRouter>
      <AppContent layoutClass={layoutClass} theme={theme} setTheme={setTheme} showToast={showToast} toast={toast} />
    </BrowserRouter>
  );
}

const AppContent = ({ layoutClass, theme, setTheme, showToast, toast }) => {
  const location = useLocation();
  const isFoodwise = location.pathname.startsWith('/foodwise');

  return (
    <div className={layoutClass}>
      {isFoodwise ? <FoodWiseNavbar theme={theme} setTheme={setTheme} /> : <PortfolioNavbar />}
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-6 md:px-8">
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/foodwise/*" element={<FoodWiseApp showToast={showToast} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {toast.visible && <Toast message={toast.message} />}
    </div>
  );

}

export default App;
