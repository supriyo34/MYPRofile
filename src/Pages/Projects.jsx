import { useEffect, useState } from "react";
import { getRepos } from "../services/githubApi";

export default function Projects() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    loadRepos();
  }, []);

  const loadRepos = async () => {
    const data = await getRepos();
    setRepos(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Projects</h2>

      {repos.map(repo => (
        <div key={repo.id}>
          <h3>{repo.name}</h3>
          <p>{repo.description}</p>
          <a href={repo.html_url} target="_blank">View Repo</a>
        </div>
      ))}
    </div>
  );
}