import { useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

function Field({ n, l, disabled, f, setF }) {
  return (
    <div className="col-md-6">
      <label>{l}</label>
      <input
        className="form-control"
        value={f[n] || ''}
        disabled={disabled}
        onChange={(e) =>
          setF({
            ...f,
            [n]: e.target.value,
          })
        }
      />
    </div>
  );
}

export default function Profile() {
  const { user } = useAuth();
  const [f, setF] = useState(user || {});
  const [msg, setMsg] = useState('');

  const save = async (e) => {
    e.preventDefault();

    try {
      const r = await api.put('/auth/profile', f);
      setF(r.data);
      setMsg('Profile updated successfully.');
    } catch (error) {
      setMsg('Unable to update profile.');
    }
  };

  return (
    <div className="section">
      <div className="container">
        <span className="eyebrow">ACCOUNT</span>

        <h2>My profile</h2>

        <div className="profile-card mt-4">
          <form onSubmit={save} className="row g-3">
            <Field n="name" l="Full name" f={f} setF={setF} />

            <Field
              n="email"
              l="Email"
              disabled
              f={f}
              setF={setF}
            />

            <Field n="phone" l="Phone" f={f} setF={setF} />

            <Field
              n="department"
              l="Department"
              f={f}
              setF={setF}
            />

            <Field n="year" l="Year" f={f} setF={setF} />

            <div className="col-12">
              <button className="btn btn-primary" type="submit">
                Save changes
              </button>

              {msg && (
                <span className="text-success ms-3">
                  {msg}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}