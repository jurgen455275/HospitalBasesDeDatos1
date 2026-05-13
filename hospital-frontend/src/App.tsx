import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { MedicamentosPage } from './pages/Medicamentos/MedicamentosPage';
import { RecetasPage } from './pages/Recetas/RecetasPage';
import { PacientesPage } from './pages/Pacientes/PacientesPage';
import { SP345Page } from './pages/SP345/SP345Page';
import { AlertasPage } from './pages/Alertas/AlertasPage';
import { AuditoriaPage } from './pages/Auditoria/AuditoriaPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="medicamentos" element={<MedicamentosPage />} />
            <Route path="recetas" element={<RecetasPage />} />
            <Route path="pacientes" element={<PacientesPage />} />
            <Route path="sp345" element={<SP345Page />} />
            <Route path="alertas" element={<AlertasPage />} />
            <Route path="auditoria" element={<AuditoriaPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
