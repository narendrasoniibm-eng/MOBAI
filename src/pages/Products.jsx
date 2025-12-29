export default function Products() {
  return (
    <div className="bg-slate-900 text-white min-h-screen px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-10 text-center">
          Our Products
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Product 1 */}
          <div className="bg-slate-800 p-6 rounded-xl hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-3">
              CodeGenAI
            </h2>
            <p className="text-gray-400 mb-4">
              AI-powered code generation platform that helps developers write,
              optimize, and understand code faster using intelligent automation.
            </p>

            <a
              href="https://codegenai-3rxq.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded font-semibold"
            >
              Visit Product →
            </a>
          </div>

          {/* Product 2 */}
          <div className="bg-slate-800 p-6 rounded-xl hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-3">
              MOBAI Analytics Engine
            </h2>
            <p className="text-gray-400">
              Advanced AI analytics platform providing predictive insights and
              intelligent decision support for businesses.
            </p>
          </div>

          {/* Product 3 */}
          <div className="bg-slate-800 p-6 rounded-xl hover:scale-105 transition">
            <h2 className="text-xl font-semibold mb-3">
              MOBAI Automation Suite
            </h2>
            <p className="text-gray-400">
              End-to-end AI automation tools to streamline workflows, improve
              efficiency, and reduce manual operations.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
