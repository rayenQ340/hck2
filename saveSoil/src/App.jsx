import { useState } from 'react';
import Home from './components/Home';
import Auth from './components/Auth';
import AdminDashboard from './components/AdminDashboard';
import CliniqueDashboard from './components/CliniqueDashboard';
import UserDashboard from './components/UserDashboard';
import { ROLES } from './lib/api';

function readSession() {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  if (!token || !userStr) return null;
  try {
    return { token, user: JSON.parse(userStr) };
  } catch {
    return null;
  }
}

function App() {
  const [session, setSession] = useState(readSession);
  const [showAuth, setShowAuth] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setSession(null);
    setShowAuth(false);
  };

  if (!session) {
    if (!showAuth) {
      return <Home onGetStarted={() => setShowAuth(true)} />;
    }
    return (
      <Auth
        onAuthSuccess={(data) =>
          setSession({ token: data.token, user: data.user })
        }
      />
    );
  }

  const { user, token } = session;

  if (user.role === ROLES.ADMIN) {
    return <AdminDashboard user={user} token={token} onLogout={handleLogout} />;
  }
  if (user.role === ROLES.CLINIQUE) {
    return <CliniqueDashboard user={user} token={token} onLogout={handleLogout} />;
  }
  return <UserDashboard user={user} token={token} onLogout={handleLogout} />;
}

export default App;
