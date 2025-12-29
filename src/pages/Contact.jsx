export default function Contact() {
  return (
    <div className="bg-slate-900 text-white min-h-screen px-6 py-24">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Contact Us
        </h1>

        <p className="text-gray-400 text-center mb-10">
          Have an idea or need an AI solution? Let’s build it together.
        </p>

        <form className="space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded bg-slate-800 text-white outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded bg-slate-800 text-white outline-none"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full p-3 rounded bg-slate-800 text-white outline-none"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
