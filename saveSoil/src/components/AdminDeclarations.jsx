import { useEffect, useState } from 'react';
import { api, FILE_BASE_URL } from '../lib/api';

const STATUSES = ['pending', 'accepted', 'collected', 'rejected'];

export default function AdminDeclarations({ token }) {
  const [tab, setTab] = useState('user'); // 'user' | 'clinique'
  const [declarations, setDeclarations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.waste.listAll(token, tab);
      setDeclarations(data.declarations);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [tab]);

  const handleStatus = async (id, status) => {
    try {
      await api.waste.updateStatus(id, status, token);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this declaration?')) return;
    try {
      await api.waste.remove(id, token);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="panel">
      <div className="declarations-header">
        <h2>Declarations</h2>
        <div className="seg">
          <button
            className={tab === 'user' ? 'seg-btn active' : 'seg-btn'}
            onClick={() => setTab('user')}
          >
            Users
          </button>
          <button
            className={tab === 'clinique' ? 'seg-btn active' : 'seg-btn'}
            onClick={() => setTab('clinique')}
          >
            Cliniques
          </button>
        </div>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="err">{error}</p>}
      {!loading && !error && declarations.length === 0 && (
        <p className="muted">No declarations.</p>
      )}

      {!loading && !error && declarations.length > 0 && (
        <table className="users-table">
          <thead>
            <tr>
              <th></th>
              <th>From</th>
              <th>Type</th>
              {tab === 'clinique' && <th>Quantity</th>}
              {tab === 'clinique' && <th>Pickup date</th>}
              <th>Address</th>
              <th>Status</th>
              <th>Created</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {declarations.map((d) => (
              <tr key={d._id}>
                <td>
                  {d.imageUrl ? (
                    <a
                      href={`${FILE_BASE_URL}${d.imageUrl}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src={`${FILE_BASE_URL}${d.imageUrl}`}
                        alt=""
                        className="thumb-sm"
                      />
                    </a>
                  ) : (
                    <span className="muted">—</span>
                  )}
                </td>
                <td>
                  <div>{d.user?.name || '—'}</div>
                  <small className="muted">{d.user?.email}</small>
                </td>
                <td style={{ textTransform: 'capitalize' }}>{d.type}</td>
                {tab === 'clinique' && (
                  <td>
                    {d.quantity} {d.unit}
                  </td>
                )}
                {tab === 'clinique' && (
                  <td>
                    {d.pickupDate
                      ? new Date(d.pickupDate).toLocaleDateString()
                      : '—'}
                  </td>
                )}
                <td>{d.pickupAddress}</td>
                <td>
                  <select
                    value={d.status}
                    onChange={(e) => handleStatus(d._id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td>{new Date(d.createdAt).toLocaleDateString()}</td>
                <td>
                  <button className="del" onClick={() => handleDelete(d._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
