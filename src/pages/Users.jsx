// // src/pages/Users.jsx
// import { useEffect, useState } from "react";
// import api from "../services/api.js";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [loadingList, setLoadingList] = useState(true);
//   const [listError, setListError] = useState("");

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");
//   const [creating, setCreating] = useState(false);
//   const [createError, setCreateError] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");

//   const fetchUsers = async () => {
//     setLoadingList(true);
//     setListError("");
//     try {
//       const res = await api.get("/users");
//       setUsers(res.data || []);
//     } catch (err) {
//       console.error(err);
//       setListError("Failed to load users");
//     } finally {
//       setLoadingList(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleCreateUser = async (e) => {
//     e.preventDefault();
//     setCreateError("");
//     setSuccessMessage("");

//     if (!name || !email || !password) {
//       setCreateError("Name, email and password are required");
//       return;
//     }

//     try {
//       setCreating(true);
//       await api.post("/users", {
//         name,
//         email,
//         phone,
//         password,
//       });

//       setSuccessMessage("User created successfully");
//       setName("");
//       setEmail("");
//       setPhone("");
//       setPassword("");

//       fetchUsers();
//     } catch (err) {
//       console.error(err);
//       const msg = err.response?.data?.message || "Failed to create user";
//       setCreateError(msg);
//     } finally {
//       setCreating(false);
//     }
//   };

//   return (
//     <div className="space-y-8">
//       {/* Page header */}
//       <div>
//         <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
//           Users
//         </h1>
//         <p className="mt-1 text-sm text-slate-600">
//           Create and manage all users in the system.
//         </p>
//       </div>

//       {/* Create user form */}
//       <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 max-w-xl">
//         <h2 className="text-lg font-semibold text-slate-900">
//           Add New User
//         </h2>
//         <p className="text-xs text-slate-500 mt-1">
//           Basic details required to assign policies later.
//         </p>

//         <form onSubmit={handleCreateUser} className="mt-4 space-y-4">
//           <div>
//             <label className="block text-sm text-slate-700">Name</label>
//             <input
//               type="text"
//               value={name}
//               required
//               onChange={(e) => setName(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
//               placeholder="User Name"
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-slate-700">Email</label>
//             <input
//               type="email"
//               value={email}
//               required
//               onChange={(e) => setEmail(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
//               placeholder="user@example.com"
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-slate-700">Phone</label>
//             <input
//               type="text"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
//               placeholder="Optional phone number"
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-slate-700">Password</label>
//             <input
//               type="password"
//               value={password}
//               required
//               onChange={(e) => setPassword(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
//               placeholder="Set initial password"
//             />
//           </div>

//           {createError && (
//             <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
//               {createError}
//             </div>
//           )}
//           {successMessage && (
//             <div className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
//               {successMessage}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={creating}
//             className="mt-2 inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-600 disabled:opacity-60 disabled:cursor-not-allowed"
//           >
//             {creating ? "Creating..." : "Create User"}
//           </button>
//         </form>
//       </section>

//       {/* Users list */}
//       <section className="space-y-3">
//         <div className="flex items-center justify-between">
//           <h2 className="text-lg font-semibold text-slate-900">
//             All Users
//           </h2>
//           {!loadingList && (
//             <span className="text-xs text-slate-500">
//               Total:{" "}
//               <span className="font-semibold text-slate-700">
//                 {users.length}
//               </span>
//             </span>
//           )}
//         </div>

//         <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
//           {loadingList ? (
//             <div className="text-sm text-slate-600">Loading users...</div>
//           ) : listError ? (
//             <div className="text-sm text-red-600">{listError}</div>
//           ) : users.length === 0 ? (
//             <div className="text-sm text-slate-600">No users found.</div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="min-w-full text-sm text-left text-slate-800">
//                 <thead className="bg-slate-50 border-b border-slate-200">
//                   <tr>
//                     <th className="px-3 py-2 font-medium">Name</th>
//                     <th className="px-3 py-2 font-medium">Email</th>
//                     <th className="px-3 py-2 font-medium">Phone</th>
//                     <th className="px-3 py-2 font-medium">Created At</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {users.map((u) => (
//                     <tr
//                       key={u._id}
//                       className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50"
//                     >
//                       <td className="px-3 py-2">{u.name}</td>
//                       <td className="px-3 py-2">{u.email}</td>
//                       <td className="px-3 py-2">
//                         {u.phone || <span className="text-slate-400">-</span>}
//                       </td>
//                       <td className="px-3 py-2 text-xs text-slate-600">
//                         {u.createdAt
//                           ? new Date(u.createdAt).toLocaleString()
//                           : "-"}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Users;

// src/pages/Users.jsx
// src/pages/Users.jsx
import { useEffect, useState } from "react";
import api from "../services/api.js";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchUsers = async () => {
    setLoadingList(true);
    setListError("");
    try {
      const res = await api.get("/users");
      setUsers(res.data || []);
    } catch (err) {
      console.error(err);
      setListError("Failed to load users");
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setCreateError("");
    setSuccessMessage("");

    if (!name || !email || !password) {
      setCreateError("Name, email and password are required");
      return;
    }

    try {
      setCreating(true);
      await api.post("/users", {
        name,
        email,
        phone,
        password,
      });

      setSuccessMessage("User created successfully");
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");

      fetchUsers();
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Failed to create user";
      setCreateError(msg);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
          Users
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Create and manage all users in the system.
        </p>
      </div>

      {/* Create user form */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 max-w-xl">
        <h2 className="text-lg font-semibold text-slate-900">
          Add New User
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Basic details required to assign policies later.
        </p>

        <form onSubmit={handleCreateUser} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm text-slate-700">Name</label>
            <input
              type="text"
              value={name}
              required
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="User Name"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700">Email</label>
            <input
              type="email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="user@example.com"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700">Phone</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="Optional phone number"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700">Password</label>
            <input
              type="password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="Set initial password"
            />
          </div>

          {createError && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {createError}
            </div>
          )}
          {successMessage && (
            <div className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
              {successMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={creating}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-600 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {creating ? "Creating..." : "Create User"}
          </button>
        </form>
      </section>

      {/* Users list */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            All Users
          </h2>
          {!loadingList && (
            <span className="text-xs text-slate-500">
              Total:{" "}
              <span className="font-semibold text-slate-700">
                {users.length}
              </span>
            </span>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
          {loadingList ? (
            <div className="text-sm text-slate-600">Loading users...</div>
          ) : listError ? (
            <div className="text-sm text-red-600">{listError}</div>
          ) : users.length === 0 ? (
            <div className="text-sm text-slate-600">No users found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left text-slate-800">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-2 font-medium">Name</th>
                    <th className="px-3 py-2 font-medium">Email</th>
                    <th className="px-3 py-2 font-medium">Phone</th>
                    <th className="px-3 py-2 font-medium">Total Policies</th>
                    <th className="px-3 py-2 font-medium">Created At</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr
                      key={u._id}
                      className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50"
                    >
                      <td className="px-3 py-2">{u.name}</td>
                      <td className="px-3 py-2">{u.email}</td>
                      <td className="px-3 py-2">
                        {u.phone || <span className="text-slate-400">-</span>}
                      </td>
                      <td className="px-3 py-2">
                        <span className="font-semibold text-slate-800">
                          {typeof u.policyCount === "number"
                            ? u.policyCount
                            : 0}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-xs text-slate-600">
                        {u.createdAt
                          ? new Date(u.createdAt).toLocaleString()
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Users;
