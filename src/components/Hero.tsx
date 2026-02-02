import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

      <div className="text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-block mb-4 px-4 py-1 border border-white/20 rounded-full bg-white/5 backdrop-blur-md text-xs font-mono tracking-widest text-gray-300"
        >
          AVAILABLE FOR GLOBAL REMOTE ROLES
        </motion.div>

        <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent">
          KUMARAVEL A
        </h1>

        <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
          Engineering <span className="text-white">Private AI Ecosystems</span>{" "}
          and high-concurrency SaaS architectures for the next generation of US
          & EU startups.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-4 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform">
            View My Proof of Work
          </button>
          <button className="px-10 py-4 border border-white/20 rounded-full font-bold hover:bg-white/10 transition-colors">
            Download CV
          </button>
        </div>
      </div>
    </section>
  );
};
