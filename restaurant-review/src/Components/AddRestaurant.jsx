

import { useState } from "react";
import api from "../Service/api";
import "./AddRestaurant.css";

function AddRestaurant({ onAdd }) {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");

  const addRestaurant = async () => {
    if (!name || !location) {
      alert("Please fill all fields");
      return;
    }

    await api.post("/restaurants", {
      name,
      location,
    });

    setName("");
    setLocation("");

    alert("Restaurant Added");

    // Refresh list
    onAdd();
  };

  return (
    <div className="add-restaurant-container">
      <h3>Add Restaurant</h3>

      <input
        type="text"
        placeholder="Restaurant Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <button onClick={addRestaurant}>Add Restaurant</button>
    </div>
  );
}

export default AddRestaurant;
