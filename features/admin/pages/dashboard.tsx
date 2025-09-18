import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const Dashboard = () => {
  return (
    <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-6 transition-transform duration-200 hover:scale-105">
          <div className="flex items-center">
            <div className="p-2 md:p-3 rounded-lg bg-primary/20 text-primary">
              <span className="w-5 md:w-6 h-5 md:h-6">🔌</span>
            </div>
            <div className="ml-3 md:ml-4">
              <h3 className="text-xs md:text-sm font-medium text-base-content/60">
                Total Services
              </h3>
              <p className="text-xl md:text-2xl font-bold text-base-content">
                24
              </p>
            </div>
          </div>
        </div>
        <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-6 transition-transform duration-200 hover:scale-105">
          <div className="flex items-center">
            <div className="p-2 md:p-3 rounded-lg bg-success/20 text-success">
              <span className="w-5 md:w-6 h-5 md:h-6">✅</span>
            </div>
            <div className="ml-3 md:ml-4">
              <h3 className="text-xs md:text-sm font-medium text-base-content/60">
                Active Services
              </h3>
              <p className="text-xl md:text-2xl font-bold text-base-content">
                18
              </p>
            </div>
          </div>
        </div>
        <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-6 transition-transform duration-200 hover:scale-105">
          <div className="flex items-center">
            <div className="p-2 md:p-3 rounded-lg bg-error/20 text-error">
              <span className="w-5 md:w-6 h-5 md:h-6">⚠️</span>
            </div>
            <div className="ml-3 md:ml-4">
              <h3 className="text-xs md:text-sm font-medium text-base-content/60">
                Issues
              </h3>
              <p className="text-xl md:text-2xl font-bold text-base-content">
                3
              </p>
            </div>
          </div>
        </div>
        <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-6 transition-transform duration-200 hover:scale-105">
          <div className="flex items-center">
            <div className="p-2 md:p-3 rounded-lg bg-info/20 text-info">
              <span className="w-5 md:w-6 h-5">📈</span>
            </div>
            <div className="ml-3 md:ml-4">
              <h3 className="text-xs md:text-sm font-medium text-base-content/60">
                Uptime
              </h3>
              <p className="text-xl md:text-2xl font-bold text-base-content">
                99.8%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-6 mb-6 md:mb-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 md:mb-6">
          <h3 className="text-lg font-semibold text-base-content mb-2 md:mb-0">
            Service Performance
          </h3>
          <div className="flex space-x-2">
            <button className="btn btn-xs md:btn-sm btn-outline transition-colors duration-200">
              Day
            </button>
            <button className="btn btn-xs md:btn-sm btn-primary transition-colors duration-200">
              Week
            </button>
            <button className="btn btn-xs md:btn-sm btn-outline transition-colors duration-200">
              Month
            </button>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[123, 12]}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#404040"
                strokeOpacity={0.3}
              />
              <XAxis
                dataKey="name"
                stroke="#a3a3a3"
                fontSize={12}
                fontWeight={500}
                tickLine={false}
                axisLine={{ stroke: "#525252", strokeWidth: 1 }}
              />
              <YAxis
                stroke="#a3a3a3"
                fontSize={12}
                fontWeight={500}
                tickLine={false}
                axisLine={{ stroke: "#525252", strokeWidth: 1 }}
                tickFormatter={(value) => value.toLocaleString()}
              />
              <Tooltip
                cursor={false}
                contentStyle={{
                  backgroundColor: "rgba(38, 38, 38, 0.8)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(64, 64, 64, 0.5)",
                  borderRadius: "12px",
                  boxShadow: "0 8px 32px -8px rgba(0, 0, 0, 0.5)",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontWeight: "500",
                  padding: "12px 16px",
                }}
                labelStyle={{
                  color: "#d4d4d4",
                  fontSize: "12px",
                  fontWeight: "400",
                }}
              />
              <Bar
                dataKey="Soumissions"
                fill="#eab308"
                fillOpacity={0.5}
                radius={[8, 8, 0, 0]}
                animationDuration={1000}
                animationEasing="ease-out"
                stroke="#eab308"
                strokeWidth={2.5}
                strokeOpacity={1}
                activeBar={{ strokeWidth: 3, stroke: "#eab308" }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-base-100 rounded-xl shadow-sm p-4 md:p-6">
        <h3 className="text-lg font-semibold text-base-content mb-4 md:mb-6">
          Recent Activity
        </h3>
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>Service</th>
                <th>Status</th>
                <th>Last Update</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>API Gateway</td>
                <td>
                  <span className="badge badge-success">Online</span>
                </td>
                <td>2 minutes ago</td>
                <td>
                  <button className="btn btn-ghost btn-xs transition-colors duration-200">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>Database Service</td>
                <td>
                  <span className="badge badge-warning">Slow</span>
                </td>
                <td>15 minutes ago</td>
                <td>
                  <button className="btn btn-ghost btn-xs transition-colors duration-200">
                    View
                  </button>
                </td>
              </tr>
              <tr>
                <td>Authentication Service</td>
                <td>
                  <span className="badge badge-success">Online</span>
                </td>
                <td>30 minutes ago</td>
                <td>
                  <button className="btn btn-ghost btn-xs transition-colors duration-200">
                    View
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
