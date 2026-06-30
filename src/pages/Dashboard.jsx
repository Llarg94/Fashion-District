import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data?.user ?? null));
  }, []);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      {user ? (
        <p>Welcome, {user.email}</p>
      ) : (
        <p>Sign in to access the dashboard.</p>
      )}
      <section className="dashboard-placeholder">
        <h2>Manage Products</h2>
        <p>Add, edit, or remove products from your collection.</p>
        <button className="btn-primary" disabled>Add Product (coming soon)</button>
      </section>
      <section className="dashboard-placeholder">
        <h2>Orders</h2>
        <p>View and manage customer orders.</p>
      </section>
    </div>
  );
}
