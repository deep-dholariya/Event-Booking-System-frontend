import { useEffect, useState } from "react";
import api from "../api/axios";

function Admin() {
  const [events, setEvents] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    date: "",
    capacity: "",
  });

  const token = localStorage.getItem("token");

  const fetchEvents = async () => {
    try {
      const { data } = await api.get("/events");
      setEvents(data.events || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const createEvent = async (e) => {
    e.preventDefault();

    try {
      await api.post("/events", form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setForm({
        name: "",
        date: "",
        capacity: "",
      });

      fetchEvents();
    } catch (error) {
      console.log(error);
      alert("Failed to create event");
    }
  };

  const updateEvent = async (e) => {
    e.preventDefault();

    try {
      await api.put(
        `/events/${editingId}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setEditingId(null);

      setForm({
        name: "",
        date: "",
        capacity: "",
      });

      fetchEvents();
    } catch (error) {
      console.log(error);
      alert("Failed to update event");
    }
  };

  const deleteEvent = async (id) => {
    try {
      await api.delete(`/events/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchEvents();
    } catch (error) {
      console.log(error);
      alert("Failed to delete event");
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      <button onClick={logout}>
        Logout
      </button>

      <br />
      <br />

      <form
        onSubmit={
          editingId
            ? updateEvent
            : createEvent
        }
      >
        <input
          type="text"
          placeholder="Event Name"
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
          required
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({
              ...form,
              date: e.target.value,
            })
          }
          required
        />

        <input
          type="number"
          placeholder="Capacity"
          value={form.capacity}
          onChange={(e) =>
            setForm({
              ...form,
              capacity: e.target.value,
            })
          }
          required
        />

        <button type="submit">
          {editingId
            ? "Update Event"
            : "Create Event"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);

              setForm({
                name: "",
                date: "",
                capacity: "",
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <hr />

      <h2>All Events</h2>

      {events.length === 0 ? (
        <p>No Events Found</p>
      ) : (
        events.map((event) => (
          <div
            key={event._id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{event.name}</h3>

            <p>
              Date:{" "}
              {new Date(
                event.date
              ).toLocaleDateString()}
            </p>

            <p>
              Capacity: {event.capacity}
            </p>

            <button
              onClick={() => {
                setEditingId(event._id);

                setForm({
                  name: event.name,
                  date:
                    event.date?.split(
                      "T"
                    )[0],
                  capacity:
                    event.capacity,
                });
              }}
            >
              Edit
            </button>

            <button
              onClick={() =>
                deleteEvent(event._id)
              }
              style={{
                marginLeft: "10px",
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Admin;