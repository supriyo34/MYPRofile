import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      
      {/* Logo */}
      <h1 className="text-xl font-bold text-blue-600">
        Supriyo
      </h1>

      {/* Links */}
      <div className="space-x-6 font-medium">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <Link to="/projects" className="hover:text-blue-600">Projects</Link>
        <Link to="/experience" className="hover:text-blue-600">Experience</Link>
        <Link to="/contact" className="hover:text-blue-600">Contact</Link>
      </div>
    </nav>
  );
}