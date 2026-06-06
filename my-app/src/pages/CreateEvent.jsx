import { useState } from "react";
import api from "../api/axios";

function CreateEvent() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    capacity: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await api.post("/events", form, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem(
            "token"
          )}`,
        },
      });

      alert("Event Created");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Create Event</h2>

      <input
        placeholder="Event Name"
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        type="date"
        onChange={(e) =>
          setForm({ ...form, date: e.target.value })
        }
      />

      <input
        type="number"
        placeholder="Capacity"
        onChange={(e) =>
          setForm({ ...form, capacity: e.target.value })
        }
      />

      <button>Create Event</button>
    </form>
  );
}

export default CreateEvent;