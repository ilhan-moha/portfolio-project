import { useState } from "react";
import ProjectCard from "./components/ProjectCard";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import SearchBar from "./components/SearchBar";
import "./App.css";
function App() {
  const [projects, setProjects] = useState([
    { id: 1, name: "First Project", description: "My first React project", link: "#" },
    { id: 2, name: "Design", description: "User interface mockup", link: "#" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (newProject) => {
    setProjects([...projects, { ...newProject, id: Date.now() }]);
  };

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App container">
      <header>
        <h1>Project Showcase</h1>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </header>

      <main>
        <ProjectForm addProject={addProject} />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  );
}

export default App;