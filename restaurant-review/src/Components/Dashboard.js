
import { useState } from "react";
import AddRestaurant from "./AddRestaurant";
import RestaurantList from "./RestaurantList";
import "./Dashboard.css";

function Dashboard() {
  const [refresh, setRefresh] = useState(false);

  const handleAdd = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">🍽️ User Dashboard</h2>

      <div className="dashboard-content">
        <AddRestaurant onAdd={handleAdd} />
        <RestaurantList refresh={refresh} />
      </div>
    </div>
  );
}

export default Dashboard;


