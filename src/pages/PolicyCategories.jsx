// src/pages/PolicyCategories.jsx
import { useEffect, useState } from "react";
import api from "../services/api.js";

const PolicyCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchCategories = async () => {
    setLoadingList(true);
    setListError("");
    try {
      const res = await api.get("/policy-categories");
      setCategories(res.data || []);
    } catch (err) {
      console.error(err);
      setListError("Failed to load categories");
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
    setSaveError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveError("");
    setSuccessMessage("");

    if (!name.trim()) {
      setSaveError("Name is required");
      return;
    }

    try {
      setSaving(true);
      if (editingId) {
        await api.put(`/policy-categories/${editingId}`, {
          name,
          description,
        });
        setSuccessMessage("Category updated successfully");
      } else {
        await api.post("/policy-categories", {
          name,
          description,
        });
        setSuccessMessage("Category created successfully");
      }

      resetForm();
      fetchCategories();
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "Failed to save category";
      setSaveError(msg);
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (category) => {
    setEditingId(category._id);
    setName(category.name);
    setDescription(category.description || "");
    setSaveError("");
    setSuccessMessage("");
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );
    if (!confirmDelete) return;

    try {
      await api.delete(`/policy-categories/${id}`);
      fetchCategories();
    } catch (err) {
      console.error(err);
      alert("Failed to delete category");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
          Policy Categories
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Define and manage insurance categories like Motor, Health, Fire, etc.
        </p>
      </div>

      {/* Create / Update Form */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 max-w-xl">
        <h2 className="text-lg font-semibold text-slate-900">
          {editingId ? "Edit Category" : "Add New Category"}
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Categories help you organize policies for users.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm text-slate-700">Name</label>
            <input
              type="text"
              value={name}
              required
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="e.g. Motor Insurance"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="Short description of this category (optional)"
            />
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

          <div className="flex items-center gap-3 mt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-600 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving
                ? editingId
                  ? "Updating..."
                  : "Creating..."
                : editingId
                ? "Update Category"
                : "Create Category"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-sm text-slate-600 hover:text-slate-800"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Categories List */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            All Categories
          </h2>
          {!loadingList && (
            <span className="text-xs text-slate-500">
              Total:{" "}
              <span className="font-semibold text-slate-700">
                {categories.length}
              </span>
            </span>
          )}
        </div>

        {loadingList ? (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 text-sm text-slate-600">
            Loading categories...
          </div>
        ) : listError ? (
          <div className="bg-red-50 border border-red-200 rounded-xl shadow-sm p-4 text-sm text-red-600">
            {listError}
          </div>
        ) : categories.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 text-sm text-slate-600">
            No categories found.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <div
                key={c._id}
                className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 min-h-[2.5rem]">
                    {c.description || "No description provided."}
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => startEdit(c)}
                    className="text-xs rounded-md border border-sky-500 text-sky-600 px-3 py-1 hover:bg-sky-50 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c._id)}
                    className="text-xs rounded-md border border-red-500 text-red-600 px-3 py-1 hover:bg-red-50 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default PolicyCategories;
