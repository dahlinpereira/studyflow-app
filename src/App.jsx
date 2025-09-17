import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { AuthProvider } from './contexts/AuthContext';

// Layouts e Rotas
import { UserLayout } from './components/UserLayout';
import { PublicLayout } from './components/PublicLayout';
import { ProtectedRoute } from './components/ProtectedRoute'; // Importa a rota protegida

// Páginas
import { DashboardPage } from './pages/DashboardPage';
import { StudyPlanPage } from './pages/StudyPlanPage';
import { StudyDeckPage } from './pages/StudyDeckPage';
import { ExplorePage } from './pages/ExplorePage';
import { RoadmapPreviewPage } from './pages/RoadmapPreviewPage';

import './index.css';

const PlaceholderPage = ({ title }) => (
    <div className="p-8">
        <h1 className="text-3xl font-bold text-white">{title}</h1>
        <p className="text-gray-400 mt-2">Esta página estará disponível em breve.</p>
    </div>
);

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Rotas Públicas */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<ExplorePage />} />
          <Route path="/preview/:roadmapId" element={<RoadmapPreviewPage />} />
        </Route>

        {/* Rotas Privadas são agora envolvidas pelo ProtectedRoute */}
        <Route element={<ProtectedRoute />}>
          <Route element={<UserLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/study-plan" element={<StudyPlanPage />} />
            <Route path="/library" element={<PlaceholderPage title="Biblioteca" />} />
            <Route path="/progress" element={<PlaceholderPage title="Progresso" />} />
            <Route path="/settings" element={<PlaceholderPage title="Configurações" />} />
          </Route>
        </Route>
        
        {/* A StudyDeckPage também deve ser privada */}
        <Route element={<ProtectedRoute />}>
           <Route 
            path="/study-deck/:roadmapId/:topicId" 
            element={<StudyDeckPage />} 
          />
        </Route>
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
    </AuthProvider>
  );
}

export default App;