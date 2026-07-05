import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/AppShell'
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
          <Route path="/publisher" element={<PublisherPage />} />
          <Route path="/bit/:id" element={<BitDetailPage />} />
          <Route path="/review" element={<ReviewerPage />} />
          <Route path="/tokens" element={<TokensPage />} />
          <Route path="/governance" element={<GovernancePage />} />
          <Route path="/funding" element={<FunderPage />} />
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
