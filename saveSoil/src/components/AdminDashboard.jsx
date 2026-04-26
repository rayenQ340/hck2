import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import AdminDeclarations from './AdminDeclarations';
import './Dashboard.css';

export default function AdminDashboard({ user, token, onLogout }) {
  const [view, setView] = useState('users'); // 'users' | 'declarations'
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.admin.listUsers(token);
      setUsers(data.users);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleRoleChange = async (id, role) => {
    try {
      await api.admin.updateRole(id, role, token);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await api.admin.deleteUser(id, token);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const counts = users.reduce(
    (acc, u) => ({ ...acc, [u.role]: (acc[u.role] || 0) + 1 }),
    {}
  );

  return (
    <div className="dash">
      <header className="dash-header">
        <div>
          <h1>
            save<span className="accent">Soil</span> · Admin
          </h1>
          <p>Welcome, {user.name}</p>
        </div>
        <button className="logout" onClick={onLogout}>Log out</button>
      </header>

      <div className="seg seg-top">
        <button
          className={view === 'users' ? 'seg-btn active' : 'seg-btn'}
          onClick={() => setView('users')}
        >
          Users
        </button>
        <button
          className={view === 'declarations' ? 'seg-btn active' : 'seg-btn'}
          onClick={() => setView('declarations')}
        >
          Declarations
        </button>
      </div>

      {view === 'declarations' ? (
        <AdminDeclarations token={token} />
      ) : (
        <>
          <section className="stats">
        <div className="stat"><strong>{users.length}</strong><span>Total users</span></div>
        <div className="stat"><strong>{counts.user || 0}</strong><span>Users</span></div>
        <div className="stat"><strong>{counts.clinique || 0}</strong><span>Cliniques</span></div>
        <div className="stat"><strong>{counts.admin || 0}</strong><span>Admins</span></div>
      </section>

      <section className="panel">
        <h2>Manage Users</h2>
        {loading && <p>Loading...</p>}
        {error && <p className="err">{error}</p>}
        {!loading && !error && (
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      disabled={u.id === user.id}
                    >
                      <option value="user">user</option>
                      <option value="clinique">clinique</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="del"
                      onClick={() => handleDelete(u.id)}
                      disabled={u.id === user.id}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
        </>
      )}
    </div>
  );
}
