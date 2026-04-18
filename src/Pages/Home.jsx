import MainLayout from "../layouts/MainLayout";

export default function Home() {
  return (
    <MainLayout>
      
      {/* Hero Section */}
      <div className="text-center mt-10">

        <img
          src="https://media.licdn.com/dms/image/D4D03AQF..."
          className="w-32 h-32 rounded-full mx-auto shadow-lg border-4 border-white"
        />

        <h1 className="text-4xl font-bold mt-4">
          Hi, I'm Supriyo 👋
        </h1>

        <p className="text-gray-600 mt-2 text-lg">
          Software Developer | .NET | React | Building scalable apps
        </p>

        <p className="mt-4 max-w-xl mx-auto text-gray-700">
          Passionate about building real-world applications and improving system design skills.
        </p>

        {/* CTA Buttons */}
        <div className="mt-6 space-x-4">

          <a
            href="https://www.linkedin.com/in/supriyo-dhar-031a6920a/"
            target="_blank"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            className="border px-5 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            Download Resume
          </a>

        </div>
      </div>

    </MainLayout>
  );
}