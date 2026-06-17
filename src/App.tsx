import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import ShowcaseDashboard from './showcase/ShowcaseDashboard';

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ShowcaseDashboard />
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
