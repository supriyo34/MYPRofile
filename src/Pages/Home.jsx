import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Supriyo Dhar</h1>
      <h3>Software Developer</h3>

      <Link to="/projects">View Projects</Link>
    </div>
  );
}