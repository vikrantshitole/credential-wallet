import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import CredentialDashboard from './features/credentials/CredentialDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<CredentialDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
