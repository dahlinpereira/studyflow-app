// studyflow-app/src/App.jsx

import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DashboardPage } from './pages/DashboardPage';
import { StudyPlanPage } from './pages/StudyPlanPage';
import { StudyDeckPage } from './pages/StudyDeckPage';
import { UserLayout } from './components/UserLayout';
import './index.css';

function App() {
  return (
    <>
      <Routes>
        {/* As rotas dentro do UserLayout compartilham a Sidebar e o Header padrão */}
        <Route 
          path="/" 
          element={
            <UserLayout title="Dashboard" subtitle="Bem-vindo de volta!">
              <DashboardPage />
            </UserLayout>
          } 
        />
        <Route 
          path="/study-plan" 
          element={<StudyPlanPage />} 
        />
        
        {/* Rota Dinâmica para a Página de Foco (CORRIGIDA) */}
        <Route 
          path="/study-deck/:roadmapId/:topicId" 
          element={<StudyDeckPage />} 
        />

        {/* Futuramente, adicionaremos aqui as rotas públicas (Explore, Preview) com o PublicLayout */}

      </Routes>
      
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            border: '1px solid #E5E7EB',
            padding: '16px',
            color: '#111827',
            background: '#FFFFFF',
          },
        }}
      />
    </>
  );
}

export default App;