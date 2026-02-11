import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "black", color: "white" }}>
      <Sidebar />

      <main style={{ flex: 1 }}>
        <Topbar />
        {children}
      </main>
    </div>
  );
}
