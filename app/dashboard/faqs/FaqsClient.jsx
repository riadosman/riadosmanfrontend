"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, Save, X } from "lucide-react";
import { createFaq, updateFaq, deleteFaq } from "../../actions/faqs";

const emptyForm = { question: "", answer: "" };

export default function FaqsClient({ initialFaqs }) {
  const [faqs, setFaqs] = useState(initialFaqs);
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
    if (!formData.question.trim() || !formData.answer.trim()) {
      setError("Both question and answer are required.");
      return;
    }
    setError("");
    setSubmitting(true);
    const res = editingId
      ? await updateFaq(editingId, formData)
      : await createFaq(formData);
    setSubmitting(false);

    if (res?.error) {
      setError(res.error);
      return;
    }
    if (editingId) {
      setFaqs((prev) => prev.map((f) => (f.id === editingId ? res.data : f)));
    } else if (res.data) {
      setFaqs((prev) => [...prev, res.data]);
    }
    resetForm();
    router.refresh();
  };

  const handleEdit = (faq) => {
    setEditingId(faq.id);
    setFormData({ question: faq.question, answer: faq.answer });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this FAQ?")) return;
    const res = await deleteFaq(id);
    if (res?.error) {
      alert(res.error);
      return;
    }
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    router.refresh();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8 text-white">
      <h1 className="text-3xl font-bold">FAQ Management</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white/5 border border-white/10 p-6 rounded-2xl"
      >
        <h2 className="text-xl font-semibold">
          {editingId ? "Edit FAQ" : "Add New FAQ"}
        </h2>
        <input
          name="question"
          placeholder="Question"
          value={formData.question}
          onChange={handleChange}
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-white/10"
          required
        />
        <textarea
          name="answer"
          placeholder="Answer"
          value={formData.answer}
          onChange={handleChange}
          rows={4}
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-white/10"
          required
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
        {faqs.length === 0 ? (
          <p className="text-gray-400">No FAQs yet.</p>
        ) : (
          faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-white/5 border border-white/10 rounded-xl p-5 flex justify-between gap-4"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{faq.question}</h3>
                <p className="text-gray-300 mt-2 whitespace-pre-wrap">{faq.answer}</p>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button
                  onClick={() => handleEdit(faq)}
                  className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg"
                  aria-label="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(faq.id)}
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
