import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gray-100 flex items-center"
    >
        
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">
          Contact Me
        </h2>

        <p className="mb-4">
          Email: manirumva@gmail.com
        </p>

        <button className="bg-black text-white px-6 py-3 rounded-lg hover:scale-105 transition">
          Send Message
        </button>
      </div>
    </section>
  );
};

export default Contact;