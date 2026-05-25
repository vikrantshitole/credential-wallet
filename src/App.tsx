import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CredentialProvider } from './context/CredentialContext';
import Layout from './components/Layout';
import CredentialDashboard from './features/credentials/CredentialDashboard';

function App() {
  return (
    <CredentialProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<CredentialDashboard />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CredentialProvider>
  );
}

export default App;
