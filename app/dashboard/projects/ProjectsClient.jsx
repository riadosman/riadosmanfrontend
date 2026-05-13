"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { updateProject, deleteProject } from "../../actions/projects";

export default function ProjectsClient({ initialProjects }) {
  const [projects, setProjects] = useState(initialProjects);
  const [editProject, setEditProject] = useState(null);
  const router = useRouter();

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditProject((prev) => ({ ...prev, [name]: value }));
  };

  const saveProject = async () => {
    if (!editProject) return;
    const res = await updateProject(editProject.id, editProject);
    if (res?.error) {
      alert(res.error);
      return;
    }
    setEditProject(null);
    router.refresh();
  };

  const handleDelete = async (project) => {
    if (!confirm(`Delete project "${project.title}"?`)) return;
    const res = await deleteProject(project.id);
    if (res?.error) {
      alert(res.error);
      return;
    }
    setProjects((prev) => prev.filter((p) => p.id !== project.id));
    router.refresh();
  };

  return (
    <div className="text-white flex flex-col items-center py-10 w-full">
      <button
        onClick={() => router.push("/dashboard/projects/new")}
        className="my-10 px-10 py-2 border-4 border-main-color bg-main-color text-white rounded-md cursor-pointer transition-all duration-300 active:scale-85"
      >
        Create New Project
      </button>
      {editProject ? (
        <div className="bg-white/5 p-6 rounded-lg w-full max-w-md flex flex-col gap-4">
          <h2 className="text-xl mb-4">Edit Project</h2>
          <input
            className="w-full mb-2 p-2 border-main-color border-2 rounded-lg "
            name="title"
            value={editProject.title}
            onChange={handleEditChange}
            placeholder="Title"
            required
          />
          <textarea
            className="w-full mb-2 p-2 border-main-color border-2 rounded-lg "
            name="description"
            value={editProject.description}
            onChange={handleEditChange}
            placeholder="Description"
            required
          />
          <input
            className="w-full mb-2 p-2 border-main-color border-2 rounded-lg "
            name="image"
            value={editProject.image}
            onChange={handleEditChange}
            placeholder="Image URL"
            required
          />
          <input
            className="w-full mb-2 p-2 border-main-color border-2 rounded-lg "
            name="livelink"
            value={editProject.livelink ?? ""}
            onChange={handleEditChange}
            placeholder="Live Link"
          />
          <input
            className="w-full mb-2 p-2 border-main-color border-2 rounded-lg "
            name="githublink"
            value={editProject.githublink}
            onChange={handleEditChange}
            placeholder="GitHub Link"
          />
          <input
            className="w-full mb-2 p-2 border-main-color border-2 rounded-lg "
            name="technologies"
            value={(editProject.technologies ?? []).join(", ")}
            onChange={(e) =>
              setEditProject((prev) => ({
                ...prev,
                technologies: e.target.value.split(",").map((t) => t.trim()).filter(Boolean),
              }))
            }
            placeholder="Technologies (comma separated)"
          />
          <label htmlFor="top">is Top project:</label>
          <select
            id="top"
            className="p-2 text-main-color border-main-color border-2 rounded-lg focus:outline-none"
            name="top"
            value={String(editProject.top)}
            onChange={handleEditChange}
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
          <div className="flex gap-4">
            <button
              onClick={saveProject}
              className="w-full px-10 py-2 border-4 border-main-color bg-main-color text-white rounded-md cursor-pointer transition-all duration-300 active:scale-85"
            >
              Save
            </button>
            <button
              onClick={() => setEditProject(null)}
              className="bg-gray-500 px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-6 justify-center">
          {projects.map((project) => (
            <div key={project.id} className="bg-gray-800 p-6 rounded-lg w-72">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-40 object-cover mb-4 rounded"
              />
              <h3 className="text-lg font-bold mb-2">{project.title}</h3>
              <p className="text-sm mb-4">{project.description}</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEditProject(project)}
                  className="cursor-pointer bg-transparent border border-main-color px-4 py-2 rounded w-full"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(project)}
                  className="cursor-pointer bg-main-color px-4 py-2 rounded w-full"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
