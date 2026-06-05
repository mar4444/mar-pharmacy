const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "MySQL",
  "Tailwind",
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center bg-gray-50"
    >
      <div className="max-w-5xl mx-auto p-16 border border-gray-200 rounded-2xl shadow-2xl">
        <h2 className="text-4xl text-black font-bold mb-8">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill) => (
                <div
                key={skill}
                className="
                    bg-white
                    dark:bg-gray-800
                    text-white
                    shadow-lg
                    rounded-lg
                    p-6
                    hover:scale-105
                    transition"
                >
                {skill}
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;