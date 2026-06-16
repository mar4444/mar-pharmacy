import ecommerce from "../assets/ecommerce.PNG";
import inventory from "../assets/Capture.PNG";
import blog from "../assets/Capture2.PNG";

const projects = [
  {
    title: "E-commerce App",
    image: ecommerce,
    description:
      "Online store built with React and Node.js",
  },
  {
    title: "Inventory System",
    image: inventory,
    description:
      "Manage products and stock",
  },
  {
    title: "Blog Platform",
    image: blog,
    description:
      "Users can publish articles",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center"
    >
      <div className="max-w-6xl mx-auto p-10 border-gray-200 rounded-2xl shadow-2xl">
        <h2 className="text-4xl font-bold mb-8">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="shadow-lg rounded-lg p-6 hover:-translate-y-2 transition"
            >
              <h3 className="text-2xl font-semibold mb-3">
                {project.title}
              </h3>

              <img
                src={project.image}
                alt={project.title}
                className="rounded-lg mb-4"
              />

              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;