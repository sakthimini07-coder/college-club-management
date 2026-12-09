import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api.get('/events/upcoming')
      .then((r) => setEvents(r.data))
      .catch((error) => console.error('Failed to load events:', error));
  }, []);

  return (
    <div className="section">
      <div className="container">
        <span className="eyebrow">WHAT'S HAPPENING</span>

        <h2>Upcoming events</h2>

        <p className="text-muted mb-5">
          Reserve your spot in workshops, competitions and campus experiences.
        </p>

        <div className="row g-4">
          {events.map((e) => (
            <div className="col-md-6 col-lg-4" key={e._id}>
              <div className="event-card">
                <div className="event-date">
                  <b>
                    {new Date(e.date).toLocaleDateString('en-IN', {
                      day: '2-digit',
                    })}
                  </b>

                  <span>
                    {new Date(e.date)
                      .toLocaleDateString('en-IN', {
                        month: 'short',
                      })
                      .toUpperCase()}
                  </span>
                </div>

                <div className="p-4">
                  <span className="badge-soft">
                    {e.category}
                  </span>

                  <h5 className="mt-3">{e.title}</h5>

                  <p>{e.description}</p>

                  <div className="small text-muted">
                    <div>
                      <i className="bi bi-clock" /> {e.time}
                    </div>

                    <div>
                      <i className="bi bi-geo-alt" /> {e.venue}
                    </div>

                    <div>
                      <i className="bi bi-person" /> 0/{e.maxParticipants} registered
                    </div>
                  </div>

                  <Link
                    className="btn btn-outline-primary mt-3"
                    to={`/events/${e._id}`}
                  >
                    View details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}