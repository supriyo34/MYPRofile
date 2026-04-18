import Navbar from "../components/Navbar";

export default function MainLayout({ children }) {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">
        {children}
      </div>
    </div>
  );
}