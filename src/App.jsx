import { Toaster } from 'react-hot-toast';
import { StudyDeckPage } from './pages/StudyDeckPage'; // <-- Importar a nova página para testes
import './index.css';

function App() {
  return (
    <>
      <StudyDeckPage />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            border: '1px solid #374151',
            padding: '16px',
            color: '#F3F4F6',
            background: '#1F2937',
          },
        }}
      />
    </>
  );
}

export default App;