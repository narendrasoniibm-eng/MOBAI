import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="bg-slate-900 text-white min-h-screen">
      <section className="max-w-6xl mx-auto px-6 py-28 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-4"
        >
          MOBAI
        </motion.h1>

        <p className="text-xl text-indigo-400 mb-6">
          Masters Of Building AI
        </p>

        <p className="text-gray-400 max-w-2xl mx-auto mb-10">
          We design, build, and deploy intelligent AI products that help
          businesses automate, analyze, and innovate for the future.
        </p>

        <div className="flex justify-center gap-6">
          <a
            href="/products"
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-semibold"
          >
            Our Products
          </a>
          <a
            href="/contact"
            className="border border-indigo-500 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-600"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
