import { useEffect, useRef, useState } from 'react';
import { api, FILE_BASE_URL, WASTE_TYPES } from '../lib/api';
import './DeclareWaste.css';

const initialForm = {
  type: 'sharps',
  description: '',
  pickupAddress: '',
  quantity: '',
  unit: 'kg',
  pickupDate: '',
};

export default function DeclareWaste({ token, onBack, variant = 'user' }) {
  const isClinique = variant === 'clinique';

  const [form, setForm] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [declarations, setDeclarations] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const fileInputRef = useRef(null);

  const loadList = async () => {
    setLoadingList(true);
    try {
      const data = await api.waste.listMine(token);
      setDeclarations(data.declarations);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadList();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setImageFile(null);
      setImagePreview('');
      return;
    }
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5MB.');
      return;
    }
    setError('');
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const resetForm = () => {
    setForm(initialForm);
    removeImage();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.pickupAddress) {
      setError('Pickup address is required.');
      return;
    }

    setSubmitting(true);
    try {
      if (isClinique) {
        if (!form.quantity || Number(form.quantity) <= 0) {
          setError('Quantity must be greater than 0.');
          setSubmitting(false);
          return;
        }
        if (!form.pickupDate) {
          setError('Preferred pickup date is required.');
          setSubmitting(false);
          return;
        }
        await api.waste.createJson(
          {
            type: form.type,
            description: form.description,
            pickupAddress: form.pickupAddress,
            quantity: Number(form.quantity),
            unit: form.unit || 'kg',
            pickupDate: form.pickupDate,
          },
          token
        );
      } else {
        if (!imageFile) {
          setError('Please upload an image of the waste.');
          setSubmitting(false);
          return;
        }
        const fd = new FormData();
        fd.append('type', form.type);
        fd.append('description', form.description);
        fd.append('pickupAddress', form.pickupAddress);
        fd.append('image', imageFile);
        await api.waste.create(fd, token);
      }
      setSuccess('Declaration submitted successfully.');
      resetForm();
      loadList();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Cancel this declaration?')) return;
    try {
      await api.waste.remove(id, token);
      loadList();
    } catch (err) {
      alert(err.message);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="declare">
      <div className="declare-header">
        <button className="back" onClick={onBack}>← Back</button>
        <h2>{isClinique ? 'Clinique Waste Declaration' : 'Declare Medical Waste'}</h2>
      </div>

      <div className="declare-grid">
        <form className="declare-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Waste Type</span>
            <select name="type" value={form.type} onChange={handleChange}>
              {WASTE_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Pickup Address</span>
            <input
              type="text"
              name="pickupAddress"
              value={form.pickupAddress}
              onChange={handleChange}
              placeholder="Street, city"
            />
          </label>

          {isClinique && (
            <>
              <div className="row two">
                <label className="field">
                  <span>Quantity</span>
                  <input
                    type="number"
                    name="quantity"
                    min="0"
                    step="0.01"
                    value={form.quantity ?? ''}
                    onChange={handleChange}
                    placeholder="0.00"
                  />
                </label>
                <label className="field">
                  <span>Unit</span>
                  <select name="unit" value={form.unit ?? 'kg'} onChange={handleChange}>
                    <option value="kg">kg</option>
                    <option value="L">L</option>
                    <option value="units">units</option>
                  </select>
                </label>
              </div>

              <label className="field">
                <span>Preferred Pickup Date</span>
                <input
                  type="date"
                  name="pickupDate"
                  min={today}
                  value={form.pickupDate ?? ''}
                  onChange={handleChange}
                />
              </label>
            </>
          )}

          <label className="field">
            <span>Description (optional)</span>
            <textarea
              name="description"
              rows="3"
              value={form.description}
              onChange={handleChange}
              placeholder="Additional details about the waste..."
            />
          </label>

          {!isClinique && (
            <div className="field">
              <span>Waste Image <em className="req">(required)</em></span>
              <label className="dropzone">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  hidden
                />
                {imagePreview ? (
                  <img src={imagePreview} alt="preview" className="preview" />
                ) : (
                  <div className="dropzone-empty">
                    <strong>Click to upload an image</strong>
                    <small>PNG, JPG up to 5MB</small>
                  </div>
                )}
              </label>
              {imageFile && (
                <button type="button" className="cancel" onClick={removeImage}>
                  Remove image
                </button>
              )}
            </div>
          )}

          {error && <div className="msg err">{error}</div>}
          {success && <div className="msg ok">{success}</div>}

          <button type="submit" className="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Declaration'}
          </button>
        </form>

        <aside className="history">
          <h3>My Declarations</h3>
          {loadingList && <p className="muted">Loading...</p>}
          {!loadingList && declarations.length === 0 && (
            <p className="muted">No declarations yet.</p>
          )}
          <ul className="list">
            {declarations.map((d) => (
              <li key={d._id} className="item">
                {d.imageUrl && (
                  <img
                    src={`${FILE_BASE_URL}${d.imageUrl}`}
                    alt={d.type}
                    className="thumb"
                  />
                )}
                <div className="item-body">
                  <div className="item-head">
                    <strong>{d.type}</strong>
                    <span className={`badge badge-${d.status}`}>{d.status}</span>
                  </div>
                  {d.quantity != null && (
                    <div className="item-meta">
                      {d.quantity} {d.unit}
                      {d.pickupDate && ` · ${new Date(d.pickupDate).toLocaleDateString()}`}
                    </div>
                  )}
                  <div className="item-meta">{d.pickupAddress}</div>
                  <div className="item-meta">
                    {new Date(d.createdAt).toLocaleDateString()}
                  </div>
                  {d.status === 'pending' && (
                    <button className="cancel" onClick={() => handleDelete(d._id)}>
                      Cancel
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
