import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import StatCard from "@/components/dashboard/StatCard";
import TokenList from "@/components/dashboard/TokenList";
import ChartShell from "@/components/dashboard/ChartShell";

export default function Page() {
  return (
    <div className="dashboard">
      <div className="dashboard-layout">
        <Sidebar />

        <main className="dashboard-main">
          <Topbar />

          <div className="dashboard-content">
            <h1 className="dashboard-title">
              Welcome, <span className="dashboard-user">Test User</span>
            </h1>

            <div className="stats-grid">
              <StatCard label="Account Balance" value="$988,750.00" iconName="wallet" />
              <StatCard label="Total Profit" value="$900,000.00" iconName="profit" />
              <StatCard label="Total Bonus" value="$350,000.00" iconName="bonus" />
              <StatCard label="Withdrawal Topup" value="$0.00" iconName="topup" />
              <StatCard label="Total Deposits" value="$0.00" iconName="deposit" />
              <StatCard label="Total Withdrawals" value="$0.00" iconName="withdraw" />
            </div>

<div className="personal-chart">
  <div className="personal-chart__header">
    Personal Chart
  </div>

  <ChartShell />
</div>
<TokenList />
            
          </div>
        </main>
      </div>
    </div>
  );
}
