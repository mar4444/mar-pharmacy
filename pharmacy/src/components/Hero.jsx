const Hero = () => {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center"
    >
      <h1 className="text-6xl font-bold mb-4">
        Hi, I'm Martin 👋
      </h1>

      <p className="text-xl text-gray-600">
        Full Stack Developer
      </p>

      <a
        href="#projects"
        className="mt-8 bg-black text-white px-6 py-3 rounded-lg hover:scale-105 transition"
      >
        View Projects
      </a>
    </section>
  );
};

export default Hero;