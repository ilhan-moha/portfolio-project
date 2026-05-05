function ProjectCard({ project, deleteProject, editProject }) {
  const handleEdit = () => {
    const newName = prompt("Edit project name:", project.name);

    if (!newName) return;

    editProject({
      ...project,
      name: newName,
    });
  };

  return (
    <div className="card">
      <h3>{project.name}</h3>
      <p>{project.description}</p>

      <a href={project.link} target="_blank" rel="noreferrer">
        View Project
      </a>

  
      <div className="card-actions">
        <button className="edit" onClick={handleEdit}>
          Edit
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;