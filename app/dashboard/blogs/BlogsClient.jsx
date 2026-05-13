"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBlog, updateBlog, deleteBlog } from "../../actions/blogs";

const emptyForm = {
  title: "",
  description: "",
  image: "",
  content: "",
  tags: "",
  author: "",
  isPublished: false,
};

export default function BlogsClient({ initialBlogs }) {
  const [blogs, setBlogs] = useState(initialBlogs);
  const [formData, setFormData] = useState(emptyForm);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingBlogId(null);
  };

  const handleAddOrEditBlog = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.content || !formData.author) {
      alert("Please fill in all required fields.");
      return;
    }
    const payload = {
      ...formData,
      tags: formData.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
    };

    setSubmitting(true);
    const res = editingBlogId
      ? await updateBlog(editingBlogId, payload)
      : await createBlog(payload);
    setSubmitting(false);

    if (res?.error) {
      alert(res.error);
      return;
    }
    resetForm();
    router.refresh();
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    const res = await deleteBlog(id);
    if (res?.error) {
      alert(res.error);
      return;
    }
    setBlogs((prev) => prev.filter((b) => b.id !== id));
    router.refresh();
  };

  const handleEdit = (blog) => {
    setFormData({
      title: blog.title,
      description: blog.description,
      image: blog.image,
      content: blog.content,
      tags: (blog.tags ?? []).join(", "),
      author: blog.author,
      isPublished: blog.is_published,
    });
    setEditingBlogId(blog.id);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">Blog Management</h1>

      <form
        onSubmit={handleAddOrEditBlog}
        className="space-y-4 bg-secondary-primary-color p-4 rounded"
      >
        <h2 className="text-xl font-semibold mb-2">
          {editingBlogId ? "Edit Blog" : "Add New Blog"}
        </h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-gray-800 text-white"
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-gray-800 text-white"
          required
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-gray-800 text-white"
          required
        />
        <textarea
          name="content"
          placeholder="Content"
          value={formData.content}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-gray-800 text-white"
          required
        />
        <input
          type="text"
          name="tags"
          placeholder="Tags (comma separated)"
          value={formData.tags}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-gray-800 text-white"
        />
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleInputChange}
          className="w-full p-2 rounded bg-gray-800 text-white"
          required
        />
        <label className="flex items-center gap-2 text-white">
          <input
            type="checkbox"
            name="isPublished"
            checked={formData.isPublished}
            onChange={handleInputChange}
          />
          Published
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="bg-green-600 px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {submitting ? "Saving..." : editingBlogId ? "Update Blog" : "Add Blog"}
        </button>

        {editingBlogId && (
          <button
            type="button"
            onClick={resetForm}
            className="ml-2 bg-gray-600 px-4 py-2 rounded hover:bg-gray-700"
          >
            Cancel
          </button>
        )}
      </form>

      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        <table className="w-full table-auto border border-gray-700 text-white">
          <thead>
            <tr>
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2">Author</th>
              <th className="border px-4 py-2">Published</th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id}>
                <td className="border px-4 py-2">{blog.title}</td>
                <td className="border px-4 py-2">{blog.author}</td>
                <td className="border px-4 py-2">{blog.is_published ? "Yes" : "No"}</td>
                <td className="border px-4 py-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(blog)}
                    className="bg-yellow-500 px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(blog.id)}
                    className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
