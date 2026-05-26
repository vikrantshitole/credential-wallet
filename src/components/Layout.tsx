import { Outlet } from 'react-router-dom';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout">
      <header className="app-header">
        <h1>Credential Wallet</h1>
        <p className="app-subtitle">Verifiable Credentials Manager</p>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <p>Powered by <a href="https://uidai.gov.in">UIDAI</a></p>
      </footer>
    </div>
  );
}
