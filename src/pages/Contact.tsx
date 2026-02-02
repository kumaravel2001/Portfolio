import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [method, setMethod] = useState<"email" | "call">("email");

  const contactData = {
    email: {
      label: "Send an Email",
      value: "akumaravel2001@gmail.com",
      link: "mailto:akumaravel2001@gmail.com?subject=Hiring Query: Full-Stack/AI Engineer",
      subtext: "Best for project proposals and technical discussions.",
    },
    call: {
      label: "Schedule a Call",
      value: "+91 9092267155",
      link: "tel:+919092267155",
      subtext: "Available for urgent syncs (EU/US Timezones).",
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 py-24"
    >
      <div className="max-w-3xl w-full text-center">
        <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">
          READY TO <br /> <span className="text-gray-500">SCALE?</span>
        </h2>

        <p className="text- -400 text-lg mb-12">
          Currently accepting new remote opportunities for 2026. <br />
          Choose how you'd like to connect:
        </p>

        {/* Toggle Switch */}
        <div className="flex bg-white/5 border border-white/10 p-1 rounded-full w-fit mx-auto mb-16">
          {(["email", "call"] as const).map((opt) => (
            <button
              key={opt}
              onClick={() => setMethod(opt)}
              className={`relative px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                method === opt ? "text-black" : "text-gray-500"
              }`}
            >
              <span className="relative z-10">{opt}</span>
              {method === opt && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Dynamic Action Card */}
        <motion.div
          key={method}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/5 border border-white/10 rounded-[3rem] p-12 backdrop-blur-3xl"
        >
          <h3 className="text-3xl font-bold mb-2">
            {contactData[method].label}
          </h3>
          <p className="text-purple-400 font-mono mb-8">
            {contactData[method].value}
          </p>
          <p className="text-gray-500 mb-10 max-w-md mx-auto">
            {contactData[method].subtext}
          </p>

          <a
            href={contactData[method].link}
            className="inline-block w-full py-6 bg-white text-black text-xl font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
          >
            HIRE ME NOW
          </a>
        </motion.div>

        <div className="mt-12 flex justify-center gap-8 text-gray-500 font-mono text-xs uppercase tracking-widest">
          <a
            href="https://linkedin.com/in/yourprofile"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/yourprofile"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://optimizercm.com"
            className="hover:text-white transition-colors"
          >
            Portfolio
          </a>
        </div>
      </div>
    </motion.section>
  );
}
