import MainLayout from "../layouts/MainLayout";
import profileImg from "../MINE.jpg";
export default function Home() {
  return (
    <MainLayout>
      <div className="min-h-[80vh] flex items-center justify-center">

        <div className="text-center max-w-3xl">

          {/* Avatar */}
          <div className="relative mx-auto w-36 h-36">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-xl opacity-40"></div>

            <img
  src={profileImg}
  className="relative w-36 h-36 rounded-full border-4 border-white shadow-xl object-cover"
/>
          </div>

          {/* Name */}
          <h1 className="text-5xl font-extrabold mt-6">
            Hi, I'm <span className="text-blue-600">Supriyo</span> 👋
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-gray-600 mt-3">
            Software Developer | .NET | React | Building scalable apps
          </p>

          {/* Description */}
          <p className="mt-4 text-gray-700 leading-relaxed">
            I build real-world applications, scalable systems, and continuously improve my 
            problem-solving and system design skills.
          </p>

          {/* Tech Stack */}
          <div className="flex justify-center flex-wrap gap-2 mt-6">
            {[".NET Core", "React", "SQL", "Blazor", "System Design"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-gray-200 rounded-full text-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-8 flex justify-center gap-4">

            <a
              href="https://www.linkedin.com/in/supriyo-dhar-031a6920a/"
              target="_blank"
              className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
            >
              LinkedIn
            </a>

            <a
              href="/resume.pdf"
              className="px-6 py-3 border rounded-xl hover:bg-gray-200 transition"
            >
              Download Resume
            </a>

          </div>

        </div>
      </div>
    </MainLayout>
  );
}