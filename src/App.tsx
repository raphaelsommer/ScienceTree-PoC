import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/AppShell'
import { RoleGuard } from '@/components/RoleGuard'
import LandingPage from '@/pages/LandingPage'
import PublisherPage from '@/pages/PublisherPage'
import BitDetailPage from '@/pages/BitDetailPage'
import ReviewerPage from '@/pages/ReviewerPage'
import TokensPage from '@/pages/TokensPage'
import GovernancePage from '@/pages/GovernancePage'
import FunderPage from '@/pages/FunderPage'
import ProvenancePage from '@/pages/ProvenancePage'
import LedgerPage from '@/pages/LedgerPage'
import WalletPage from '@/pages/WalletPage'
import SynthesisPage from '@/pages/SynthesisPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/publisher"
            element={
              <RoleGuard role="contributor">
                <PublisherPage />
              </RoleGuard>
            }
          />
          <Route path="/bit/:id" element={<BitDetailPage />} />
          <Route
            path="/review"
            element={
              <RoleGuard role="reviewer">
                <ReviewerPage />
              </RoleGuard>
            }
          />
          <Route
            path="/tokens"
            element={
              <RoleGuard role="admin">
                <TokensPage />
              </RoleGuard>
            }
          />
          <Route path="/governance" element={<GovernancePage />} />
          <Route
            path="/funding"
            element={
              <RoleGuard role="funder">
                <FunderPage />
              </RoleGuard>
            }
          />
          <Route path="/provenance" element={<ProvenancePage />} />
          <Route path="/ledger" element={<LedgerPage />} />
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/synthesis" element={<SynthesisPage />} />
          <Route path="*" element={<LandingPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
