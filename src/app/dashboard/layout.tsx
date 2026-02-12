import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import Footer from "@/components/dashboard/Footer";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dashboard">
      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-main">
          <Topbar />
          <div className="dashboard-content">{children}</div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
