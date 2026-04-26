import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import DeclareWaste from './DeclareWaste';
import './Dashboard.css';

export default function UserDashboard({ user, token, onLogout }) {
  const [view, setView] = useState('home');
  const [declarations, setDeclarations] = useState([]);

  const loadStats = async () => {
    try {
      const data = await api.waste.listMine(token);
      setDeclarations(data.declarations);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    loadStats();
  }, [view]);

  const pending = declarations.filter((d) => d.status === 'pending').length;
  const collected = declarations.filter((d) => d.status === 'collected').length;

  return (
    <div className="dash">
      <header className="dash-header">
        <div>
          <h1>
            save<span className="accent">Soil</span>
          </h1>
          <p>Hi, {user.name}</p>
        </div>
        <button className="logout" onClick={onLogout}>Log out</button>
      </header>

      {view === 'declare' ? (
        <DeclareWaste token={token} variant="user" onBack={() => setView('home')} />
      ) : (
        <>
          <section className="stats">
            <div className="stat"><strong>{declarations.length}</strong><span>Total declarations</span></div>
            <div className="stat"><strong>{pending}</strong><span>Pending</span></div>
            <div className="stat"><strong>{collected}</strong><span>Collected</span></div>
          </section>

          <section className="panel">
            <h2>Your Dashboard</h2>
            <p>Track your medical waste declarations and request pickups.</p>
            <div className="cards">
              <button className="action-card" onClick={() => setView('declare')}>
                <strong>+</strong>
                <span>Declare Medical Waste</span>
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
