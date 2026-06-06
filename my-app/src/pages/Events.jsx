import { useEffect, useState } from "react";
import api from "../api/axios";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get("/events");

      setEvents(data.events || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  if (loading) {
    return <h2>Loading Events...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h1>All Events</h1>

        <button onClick={logout}>
          Logout
        </button>
      </div>

      {events.length === 0 ? (
        <h3>No Events Available</h3>
      ) : (
        <div>
          {events.map((event) => (
            <div
              key={event._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
                boxShadow:
                  "0 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <h2>{event.name}</h2>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(
                  event.date
                ).toLocaleDateString()}
              </p>

              <p>
                <strong>Capacity:</strong>{" "}
                {event.capacity}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Events;