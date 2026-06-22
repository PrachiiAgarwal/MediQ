import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  return (
    <div className="app-container">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <h1 className="page-title">MediQ Dashboard</h1>

        <div className="cards-grid">
          <DashboardCard title="Total Medicines" value="245" />
          <DashboardCard title="Low Stock" value="18" />
          <DashboardCard title="Expiring Soon" value="12" />
          <DashboardCard title="Out of Stock" value="6" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;