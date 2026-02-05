import { useEffect, useState } from "react";
import { getMyProfile } from "../api/auth";

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getMyProfile()
      .then((res) => setUser(res.data.user))
      .catch(() => {
        localStorage.removeItem("token");
        window.location.href = "/";
      });
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Plan: {user.plan}</p>
    </div>
  );
};

export default Dashboard;
