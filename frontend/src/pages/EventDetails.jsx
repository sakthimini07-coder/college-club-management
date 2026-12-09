```jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const loadEvent = async () => {
      try {
        setError('');
        const response = await api.get(`/events/${id}`);
        setEvent(response.data);
      } catch (err) {
        console.error('Event loading error:', err);
        setError(
          err.response?.data?.message ||
          'Event could not be loaded.'
        );
      }
    };

    loadEvent();
  }, [id]);

  const register = async () => {
    if (!user) {
      setMsg('Please login to register.');
      return;
    }

    try {
      await api.post('/registrations', { event: id });
      setMsg('Registration confirmed!');
    } catch (err) {
      setMsg(
        err.response?.data?.message ||
        'Registration failed'
      );
    }
  };

  if (error) {
    return (
      <div className="page-center">
        <div className="alert alert-danger">
          {error}
        </div>

        <Link to="/events" className="btn btn-primary mt-3">
          ← Back to events
        </Link>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="page-center">
        <div className="spinner-border" role="status"></div>
        <p className="mt-3">Loading event...</p>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container">
        <Link to="/events">← Back to events</Link>

        <div className="detail-card event-detail mt-3">
          <div className="event-visual">
            <i className="bi bi-calendar2-event"></i>
          </div>

          <div className="p-5">
            <span className="badge-soft">
              {event.club?.name || 'College Club'}
            </span>

            <h1 className="mt-3">{event.title}</h1>

            <p className="lead">
              {event.description}
            </p>

            <div className="row g-3 my-4">
              <Info
                t="Date"
                v={
                  event.date
                    ? new Date(event.date).toLocaleDateString('en-IN')
                    : '-'
                }
              />

              <Info
                t="Time"
                v={event.time || '-'}
              />

              <Info
                t="Venue"
                v={event.venue || '-'}
              />

              <Info
                t="Registration deadline"
                v={
                  event.registrationDeadline
                    ? new Date(
                        event.registrationDeadline
                      ).toLocaleDateString('en-IN')
                    : '-'
                }
              />
            </div>

            {msg && (
              <div className="alert alert-info">
                {msg}
              </div>
            )}

            <button
              className="btn btn-primary"
              onClick={register}
            >
              Register for event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ t, v }) {
  return (
    <div className="col-sm-6">
      <div className="info-box">
        <small>{t}</small>
        <strong>{v}</strong>
      </div>
    </div>
  );
}
```
