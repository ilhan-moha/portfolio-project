 import { useState } from "react";

function ProjectForm({ addProject }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    link: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) return;

    addProject(formData);

    setFormData({
      name: "",
      description: "",
      link: "",
    });
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h3>Add New Project</h3>

      <input
        name="name"
        value={formData.name}
        placeholder="Project Name"
        onChange={handleChange}
      />

      <textarea
        name="description"
        value={formData.description}
        placeholder="Project Description"
        onChange={handleChange}
      />

      <input
        name="link"
        value={formData.link}
        placeholder="Project Link"
        onChange={handleChange}
      />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default ProjectForm;