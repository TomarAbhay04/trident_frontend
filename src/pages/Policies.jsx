// src/pages/Policies.jsx
import { useEffect, useState } from "react";
import api from "../services/api.js";

const FILE_BASE_URL = "http://localhost:5000"; // change if backend URL different

const Policies = () => {
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [policies, setPolicies] = useState([]);

  const [loadingData, setLoadingData] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [userId, setUserId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [policyNumber, setPolicyNumber] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [documentFile, setDocumentFile] = useState(null);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchInitialData = async () => {
    setLoadingData(true);
    setLoadError("");

    try {
      const [usersRes, categoriesRes, policiesRes] = await Promise.all([
        api.get("/users"),
        api.get("/policy-categories"),
        api.get("/policies"),
      ]);

      setUsers(usersRes.data || []);
      setCategories(categoriesRes.data || []);
      setPolicies(policiesRes.data || []);
    } catch (err) {
      console.error(err);
      setLoadError("Failed to load data (users/categories/policies)");
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const resetForm = () => {
    setUserId("");
    setCategoryId("");
    setPolicyNumber("");
    setStartDate("");
    setEndDate("");
    setDocumentFile(null);
    setSaveError("");
    setSuccessMessage("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setDocumentFile(file || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveError("");
    setSuccessMessage("");

    if (!userId || !categoryId || !policyNumber || !startDate || !endDate) {
      setSaveError("All fields except document are required");
      return;
    }

    try {
      setSaving(true);
      const formData = new FormData();
      formData.append("userId", userId);
      formData.append("categoryId", categoryId);
      formData.append("policyNumber", policyNumber);
      formData.append("startDate", startDate);
      formData.append("endDate", endDate);
      if (documentFile) {
        formData.append("document", documentFile);
      }

      await api.post("/policies", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setSuccessMessage("Policy assigned successfully");
      resetForm();

      const res = await api.get("/policies");
      setPolicies(res.data || []);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Failed to assign policy";
      setSaveError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
          Policies
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Assign policies to users and view all linked policies.
        </p>
      </div>

      {/* Assign Policy Form */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 max-w-3xl">
        <h2 className="text-lg font-semibold text-slate-900">
          Assign Policy to User
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Select a user, choose a category and define policy duration.
        </p>

        {loadingData ? (
          <div className="mt-4 text-sm text-slate-600">
            Loading users & categories...
          </div>
        ) : loadError ? (
          <div className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {loadError}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {/* User */}
            <div>
              <label className="block text-sm text-slate-700">User</label>
              <select
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              >
                <option value="">Select User</option>
                {users.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm text-slate-700">
                Policy Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Policy Number */}
            <div>
              <label className="block text-sm text-slate-700">
                Policy Number
              </label>
              <input
                type="text"
                value={policyNumber}
                required
                onChange={(e) => setPolicyNumber(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                placeholder="Enter policy number"
              />
            </div>

            {/* Dates */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-sm text-slate-700">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  required
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                />
              </div>

              <div className="flex-1">
                <label className="block text-sm text-slate-700">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  required
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                />
              </div>
            </div>

            {/* Document */}
            <div>
              <label className="block text-sm text-slate-700">
                Policy Document (optional)
              </label>
              <input
                type="file"
                onChange={handleFileChange}
                className="mt-1 block w-full text-sm text-slate-700 file:mr-3 file:rounded-md file:border-none file:bg-slate-100 file:px-3 file:py-1 file:text-xs file:font-medium file:text-slate-800 hover:file:bg-slate-200"
              />
              {documentFile && (
                <div className="mt-1 text-xs text-slate-600">
                  Selected: <span className="font-medium">{documentFile.name}</span>
                </div>
              )}
            </div>

            {saveError && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {saveError}
              </div>
            )}
            {successMessage && (
              <div className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                {successMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={saving || loadingData}
              className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-600 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving ? "Assigning..." : "Assign Policy"}
            </button>
          </form>
        )}
      </section>

      {/* Policies list */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            All Policies
          </h2>
          {!loadingData && (
            <span className="text-xs text-slate-500">
              Total:{" "}
              <span className="font-semibold text-slate-700">
                {policies.length}
              </span>
            </span>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
          {loadingData ? (
            <div className="text-sm text-slate-600">Loading policies...</div>
          ) : policies.length === 0 ? (
            <div className="text-sm text-slate-600">No policies found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left text-slate-800">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-2 font-medium">User</th>
                    <th className="px-3 py-2 font-medium">Category</th>
                    <th className="px-3 py-2 font-medium">Policy No.</th>
                    <th className="px-3 py-2 font-medium">Start Date</th>
                    <th className="px-3 py-2 font-medium">End Date</th>
                    <th className="px-3 py-2 font-medium">Document</th>
                  </tr>
                </thead>
                <tbody>
                  {policies.map((p) => (
                    <tr
                      key={p._id}
                      className="border-b last:border-b-0 border-slate-100 hover:bg-slate-50"
                    >
                      <td className="px-3 py-2">
                        <div className="font-medium text-slate-900">
                          {p.user?.name || "-"}
                        </div>
                        <div className="text-xs text-slate-500">
                          {p.user?.email || ""}
                        </div>
                      </td>
                      <td className="px-3 py-2 text-slate-800">
                        {p.category?.name || "-"}
                      </td>
                      <td className="px-3 py-2 text-slate-800">
                        {p.policyNumber || "-"}
                      </td>
                      <td className="px-3 py-2 text-xs text-slate-700">
                        {p.startDate
                          ? new Date(p.startDate).toLocaleDateString()
                          : "-"}
                      </td>
                      <td className="px-3 py-2 text-xs text-slate-700">
                        {p.endDate
                          ? new Date(p.endDate).toLocaleDateString()
                          : "-"}
                      </td>
                      <td className="px-3 py-2">
                        {p.documentPath ? (
                          <a
                            href={`${FILE_BASE_URL}${p.documentPath}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sky-600 hover:text-sky-700 hover:underline"
                          >
                            View
                          </a>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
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

export default Policies;
