"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, Save, X } from "lucide-react";
import {
  createProgrammingLang,
  updateProgrammingLang,
  deleteProgrammingLang,
} from "../../actions/programming-langs";

const emptyForm = { name: "", description: "", proficiency: 50, logo: "" };

export default function TechClient({ initialItems }) {
  const [items, setItems] = useState(initialItems);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError("Name is required.");
      return;
    }
    setError("");
    setSubmitting(true);
    const payload = {
      ...formData,
      description: formData.description || formData.name,
      logo: formData.logo || "🛠️",
      proficiency: Number(formData.proficiency) || 0,
    };
    const res = editingId
      ? await updateProgrammingLang(editingId, payload)
      : await createProgrammingLang(payload);
    setSubmitting(false);

    if (res?.error) {
      setError(res.error);
      return;
    }
    if (editingId) {
      setItems((prev) => prev.map((p) => (p.id === editingId ? res.data : p)));
    } else if (res.data) {
      setItems((prev) => [...prev, res.data]);
    }
    resetForm();
    router.refresh();
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      description: item.description ?? "",
      proficiency: item.proficiency ?? 50,
      logo: item.logo ?? "",
    });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this technology?")) return;
    const res = await deleteProgrammingLang(id);
    if (res?.error) {
      alert(res.error);
      return;
    }
    setItems((prev) => prev.filter((p) => p.id !== id));
    router.refresh();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 text-white">
      <h1 className="text-3xl font-bold">Tech & Tools</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white/5 border border-white/10 p-6 rounded-2xl"
      >
        <h2 className="text-xl font-semibold">
          {editingId ? "Edit Tech" : "Add New Tech"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            placeholder="Name (e.g. React)"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-800 text-white border border-white/10"
            required
          />
          <input
            name="logo"
            placeholder="Icon (emoji or image URL)"
            value={formData.logo}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-800 text-white border border-white/10"
          />
        </div>
        <input
          name="description"
          placeholder="Short description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-white/10"
        />
        <div>
          <label className="block text-sm text-gray-300 mb-2">
            Proficiency: {formData.proficiency}%
          </label>
          <input
            type="range"
            name="proficiency"
            min="0"
            max="100"
            value={formData.proficiency}
            onChange={handleChange}
            className="w-full"
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 bg-main-color px-4 py-2 rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {submitting ? "Saving..." : editingId ? "Update" : "Add"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-600 px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center gap-2"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.length === 0 ? (
          <p className="text-gray-400">No technologies yet.</p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="bg-white/5 border border-white/10 rounded-xl p-5 flex justify-between items-start gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{item.logo || "🛠️"}</span>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <span className="text-sm text-gray-400 ml-auto">
                    {item.proficiency}%
                  </span>
                </div>
                <p className="text-sm text-gray-300">{item.description}</p>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button
                  onClick={() => handleEdit(item)}
                  className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg"
                  aria-label="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg"
                  aria-label="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
