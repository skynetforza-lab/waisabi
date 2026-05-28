import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AppShell } from './components/layout/AppShell';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { MyDeals } from './pages/MyDeals';
import { DealDetail } from './pages/DealDetail';
import { DealSourcing } from './pages/DealSourcing';
import { InvestorMatching } from './pages/InvestorMatching';
import { SPACMatching } from './pages/SPACMatching';
import { CompanyMatching } from './pages/CompanyMatching';
import { Skills } from './pages/Skills';
import { ScheduledTasks } from './pages/ScheduledTasks';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/deals" element={<MyDeals />} />
            <Route path="/deals/:id" element={<DealDetail />} />
            <Route path="/origination" element={<Navigate to="/origination/deal-sourcing" replace />} />
            <Route path="/origination/deal-sourcing" element={<DealSourcing />} />
            <Route path="/fundraising" element={<Navigate to="/fundraising/investor-matching" replace />} />
            <Route path="/fundraising/investor-matching" element={<InvestorMatching />} />
            <Route path="/ma" element={<Navigate to="/ma/spac-matching" replace />} />
            <Route path="/ma/spac-matching" element={<SPACMatching />} />
            <Route path="/ma/company-matching" element={<CompanyMatching />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/samurai" element={<Navigate to="/skills" replace />} />
            <Route path="/scheduled-tasks" element={<ScheduledTasks />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
