"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Edit2, Trash2, Save, X } from "lucide-react";
import {
  createExperience,
  updateExperience,
  deleteExperience,
} from "../../actions/experiences";

const emptyForm = {
  title: "",
  company: "",
  period: "",
  description: "",
  technologies: "",
  display_order: 0,
};

export default function ExperiencesClient({ initialItems }) {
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
    if (
      !formData.title.trim() ||
      !formData.company.trim() ||
      !formData.period.trim() ||
      !formData.description.trim()
    ) {
      setError("Title, company, period and description are all required.");
      return;
    }
    setError("");
    setSubmitting(true);
    const payload = {
      ...formData,
      technologies: formData.technologies
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      display_order: Number(formData.display_order) || 0,
    };
    const res = editingId
      ? await updateExperience(editingId, payload)
      : await createExperience(payload);
    setSubmitting(false);

    if (res?.error) {
      setError(res.error);
      return;
    }
    if (editingId) {
      setItems((prev) => prev.map((it) => (it.id === editingId ? res.data : it)));
    } else if (res.data) {
      setItems((prev) => [...prev, res.data]);
    }
    resetForm();
    router.refresh();
  };

  const handleEdit = (it) => {
    setEditingId(it.id);
    setFormData({
      title: it.title,
      company: it.company,
      period: it.period,
      description: it.description,
      technologies: (it.technologies ?? []).join(", "),
      display_order: it.display_order ?? 0,
    });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this experience entry?")) return;
    const res = await deleteExperience(id);
    if (res?.error) {
      alert(res.error);
      return;
    }
    setItems((prev) => prev.filter((it) => it.id !== id));
    router.refresh();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 text-white">
      <h1 className="text-3xl font-bold">Experience Timeline</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white/5 border border-white/10 p-6 rounded-2xl"
      >
        <h2 className="text-xl font-semibold">
          {editingId ? "Edit Experience" : "Add New Experience"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="title"
            placeholder="Role / Title"
            value={formData.title}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-800 text-white border border-white/10"
            required
          />
          <input
            name="company"
            placeholder="Company / Institution"
            value={formData.company}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-800 text-white border border-white/10"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="period"
            placeholder='Period (e.g. "2025/04 - Present")'
            value={formData.period}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-800 text-white border border-white/10"
            required
          />
          <input
            type="number"
            name="display_order"
            placeholder="Display order (lower = first)"
            value={formData.display_order}
            onChange={handleChange}
            className="p-3 rounded-lg bg-gray-800 text-white border border-white/10"
          />
        </div>

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-white/10"
          required
        />

        <input
          name="technologies"
          placeholder="Technologies (comma separated)"
          value={formData.technologies}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-white/10"
        />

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

      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-gray-400">No experiences yet.</p>
        ) : (
          items.map((it) => (
            <div
              key={it.id}
              className="bg-white/5 border border-white/10 rounded-xl p-5 flex justify-between items-start gap-4"
            >
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-semibold text-lg">{it.title}</h3>
                  <span className="text-sm text-main-secondary-color">
                    {it.period}
                  </span>
                </div>
                <p className="text-gray-300">{it.company}</p>
                <p className="text-gray-400 text-sm mt-2 whitespace-pre-wrap">
                  {it.description}
                </p>
                {it.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {it.technologies.map((t, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 bg-main-color/20 text-xs rounded-full text-main-secondary-color"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button
                  onClick={() => handleEdit(it)}
                  className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg"
                  aria-label="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(it.id)}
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
