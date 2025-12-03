// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../services/api.js";

// const Dashboard = () => {
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [activeFilter, setActiveFilter] = useState("nextWeek");

//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await api.get("/dashboard");
//         setStats(res.data);
//       } catch (err) {
//         setError("Failed to load dashboard data");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchStats();
//   }, []);

//   if (loading) return <div className="text-gray-600">Loading dashboard...</div>;
//   if (error)
//     return (
//       <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg border border-red-300">
//         {error}
//       </div>
//     );

//   if (!stats) return null;

//   const getFilteredPolicies = () => {
//     if (activeFilter === "nextWeek") return stats.nextWeekExpiring || [];
//     if (activeFilter === "currentMonth") return stats.currentMonthExpiring || [];
//     return stats.nextTwoMonthsExpiring || [];
//   };

//   const filteredPolicies = getFilteredPolicies();

//   const labelMap = {
//     nextWeek: "Next Week Expiring",
//     currentMonth: "This Month Expiring",
//     nextTwoMonths: "Next 2 Months Expiring",
//   };

//   return (
//     <div className="space-y-10">
//       <header>
//         <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
//         <p className="text-slate-600 mt-1">
//           Manage users & policies efficiently.
//         </p>
//       </header>

//       {/* Stat Cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//         <Card
//           title="Total Users"
//           value={stats.totalUsers}
//           desc="View all users"
//           onClick={() => navigate("/users")}
//         />
//         <Card
//           title="Policy Categories"
//           value={stats.totalCategories}
//           desc="Manage types"
//           onClick={() => navigate("/policy-categories")}
//         />
//         <Card
//           title="Total Policies"
//           value={stats.totalPolicies}
//           desc="Assigned policies"
//           onClick={() => navigate("/policies")}
//         />
//       </div>

//       {/* Filter Section */}
//       <div className="space-y-4">
//         <div className="flex flex-col sm:flex-row items-center justify-between">
//           <h2 className="text-lg font-semibold text-slate-900">
//             {labelMap[activeFilter]}
//           </h2>

//           <div className="flex gap-3 bg-white border px-3 py-1 rounded-full shadow-sm">
//             {[
//               ["nextWeek", "Next Week"],
//               ["currentMonth", "This Month"],
//               ["nextTwoMonths", "Next 2 Months"],
//             ].map(([key, label]) => (
//               <button
//                 key={key}
//                 onClick={() => setActiveFilter(key)}
//                 className={
//                   "px-3 py-1 text-sm rounded-full transition " +
//                   (activeFilter === key
//                     ? "bg-sky-500 text-white shadow"
//                     : "text-slate-600 hover:bg-gray-100")
//                 }
//               >
//                 {label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="bg-white shadow rounded-xl p-4">
//           <PolicyTable policies={filteredPolicies} />
//         </div>
//       </div>
//     </div>
//   );
// };

// const Card = ({ title, value, desc, onClick }) => (
//   <button
//     onClick={onClick}
//     className="group bg-white w-full text-left border rounded-xl p-5 shadow-sm hover:shadow-md hover:border-sky-400 transition"
//   >
//     <h3 className="text-sm text-slate-500 uppercase tracking-wide">
//       {title}
//     </h3>
//     <p className="text-3xl font-bold text-sky-600 mt-1">{value}</p>
//     <p className="text-xs text-slate-500 mt-2 group-hover:text-slate-700">
//       {desc}
//     </p>
//   </button>
// );

// const PolicyTable = ({ policies }) => {
//   if (!policies.length)
//     return <p className="text-slate-600 text-sm">No expiring policies found.</p>;

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full border-collapse text-left text-sm">
//         <thead className="bg-slate-50 border-b">
//           <tr>
//             <th className="py-2 px-3 text-slate-600 font-medium">User</th>
//             <th className="py-2 px-3 text-slate-600 font-medium">
//               Category
//             </th>
//             <th className="py-2 px-3 text-salte-600 font-medium">
//               Policy No.
//             </th>
//             <th className="py-2 px-3 text-slate-600 font-medium">
//               End Date
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {policies.map((p) => (
//             <tr key={p._id} className="hover:bg-sky-50">
//               <td className="py-2 px-3 font-medium">
//                 {p.user?.name}{" "}
//                 <span className="text-xs text-slate-500">
//                   ({p.user?.email})
//                 </span>
//               </td>
//               <td className="py-2 px-3 text-slate-700">
//                 {p.category?.name}
//               </td>
//               <td className="py-2 px-3 text-slate-700">
//                 {p.policyNumber}
//               </td>
//               <td className="py-2 px-3 text-slate-700">
//                 {new Date(p.endDate).toLocaleDateString()}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Dashboard;








import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("nextWeek");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/dashboard");
        setStats(res.data);
      } catch (err) {
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="text-gray-600">Loading dashboard...</div>;

  if (error) {
    return (
      <div className="bg-red-100 text-red-600 px-4 py-2 rounded-lg border border-red-300">
        {error}
      </div>
    );
  }

  if (!stats) return null;

  const getFilteredPolicies = () => {
    if (activeFilter === "nextWeek") return stats.nextWeekExpiring || [];
    if (activeFilter === "currentMonth") return stats.currentMonthExpiring || [];
    return stats.nextTwoMonthsExpiring || [];
  };

  const filteredPolicies = getFilteredPolicies();

  const labelMap = {
    nextWeek: "Next Week Expiring Policies",
    currentMonth: "This Month Expiring Policies",
    nextTwoMonths: "Next 2 Months Expiring Policies",
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <header>
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">
          Manage users & policies efficiently.
        </p>
      </header>

      {/* Main Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card
          title="Total Users"
          value={stats.totalUsers ?? 0}
          desc="View all users"
          onClick={() => navigate("/users")}
        />
        <Card
          title="Policy Categories"
          value={stats.totalCategories ?? 0}
          desc="Manage types"
          onClick={() => navigate("/policy-categories")}
        />
        <Card
          title="Total Policies"
          value={stats.totalPolicies ?? 0}
          desc="Assigned policies"
          onClick={() => navigate("/policies")}
        />
      </div>

      {/* Policy Start Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MiniCard
          title="Policies Started This Week"
          value={stats.policiesThisWeek ?? 0}
        />
        <MiniCard
          title="Policies Started This Month"
          value={stats.policiesThisMonth ?? 0}
        />
        <MiniCard
          title="Policies Starting Next 2 Months"
          value={stats.policiesNextTwoMonths ?? 0}
        />
      </div>

      {/* Expiring Policies Filter Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {labelMap[activeFilter]}
            </h2>
            <p className="text-xs text-slate-500">
              Users whose policies are nearing expiry.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white border px-3 py-1 rounded-full shadow-sm">
            {[
              ["nextWeek", "Next Week"],
              ["currentMonth", "This Month"],
              ["nextTwoMonths", "Next 2 Months"],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveFilter(key)}
                className={
                  "px-3 py-1 text-sm rounded-full transition " +
                  (activeFilter === key
                    ? "bg-sky-500 text-white shadow"
                    : "text-slate-600 hover:bg-gray-100")
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-800">
              {labelMap[activeFilter]}
            </span>
            <span className="text-xs text-slate-500">
              Total:{" "}
              <span className="font-semibold text-slate-800">
                {filteredPolicies.length}
              </span>
            </span>
          </div>
          <PolicyTable policies={filteredPolicies} />
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, value, desc, onClick }) => (
  <button
    onClick={onClick}
    className="group bg-white w-full text-left border rounded-xl p-5 shadow-sm hover:shadow-md hover:border-sky-400 transition"
  >
    <h3 className="text-sm text-slate-500 uppercase tracking-wide">
      {title}
    </h3>
    <p className="text-3xl font-bold text-sky-600 mt-1">{value}</p>
    <p className="text-xs text-slate-500 mt-2 group-hover:text-slate-700">
      {desc}
    </p>
  </button>
);

const MiniCard = ({ title, value }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
    <div className="text-xs text-slate-500 uppercase tracking-wide">
      {title}
    </div>
    <div className="mt-2 text-2xl font-semibold text-slate-900">
      {value}
    </div>
  </div>
);

const PolicyTable = ({ policies }) => {
  if (!policies.length) {
    return (
      <p className="text-slate-600 text-sm">
        No expiring policies found for this range.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-slate-50 border-b">
          <tr>
            <th className="py-2 px-3 text-slate-600 font-medium">User</th>
            <th className="py-2 px-3 text-slate-600 font-medium">Category</th>
            <th className="py-2 px-3 text-slate-600 font-medium">
              Policy No.
            </th>
            <th className="py-2 px-3 text-slate-600 font-medium">
              End Date
            </th>
          </tr>
        </thead>
        <tbody>
          {policies.map((p) => (
            <tr key={p._id} className="hover:bg-sky-50">
              <td className="py-2 px-3 font-medium">
                {p.user?.name}{" "}
                <span className="text-xs text-slate-500">
                  ({p.user?.email})
                </span>
              </td>
              <td className="py-2 px-3 text-slate-700">
                {p.category?.name}
              </td>
              <td className="py-2 px-3 text-slate-700">
                {p.policyNumber}
              </td>
              <td className="py-2 px-3 text-slate-700">
                {p.endDate
                  ? new Date(p.endDate).toLocaleDateString()
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
