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
      <div className="max-w-5xl mx-auto p-10">
        <h2 className="text-4xl font-bold mb-8">
          Skills
        </h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white shadow-md px-6 py-3 rounded-lg"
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