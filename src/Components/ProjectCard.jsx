export default function ProjectCard({ repo }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">

      <h3 className="text-xl font-semibold">{repo.name}</h3>

      <p className="text-gray-600 mt-2">
        {repo.description || "No description available"}
      </p>

      <div className="flex justify-between mt-4 text-sm text-gray-500">
        <span>⭐ {repo.stargazers_count}</span>
        <span>{repo.language}</span>
      </div>

      <a
        href={repo.html_url}
        target="_blank"
        className="text-blue-600 mt-3 inline-block hover:underline"
      >
        View Project →
      </a>

    </div>
  );
}