import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import ProjectCard from "../components/ProjectCard";
import { getRepos } from "../services/githubApi";

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadRepos();
  }, []);

  const loadRepos = async () => {
    try {
      const data = await getRepos();
      setRepos(data);
    } catch (err) {
      setError("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <h2 className="text-3xl font-bold mb-6">My Projects</h2>

      {/* Loading */}
      {loading && (
        <div className="text-center text-gray-500">
          Loading projects...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-center text-red-500">
          {error}
        </div>
      )}

      {/* Projects Grid */}
      {!loading && !error && (
        <div className="grid md:grid-cols-2 gap-6">
          {repos.length > 0 ? (
            repos.map((repo) => (
              <ProjectCard key={repo.id} repo={repo} />
            ))
          ) : (
            <p>No projects found</p>
          )}
        </div>
      )}
    </MainLayout>
  );
}