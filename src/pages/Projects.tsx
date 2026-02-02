import { motion, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import { ProjectCard } from "../components/ProjectCard";

const myProjects = [
  {
    title: "Enterprise AI (Llama + RAG)",
    description:
      "Secure local AI chatbot for 3,000+ employees using Llama 3 and RAG architecture.",
    tags: ["Python", "FastAPI", "Llama", "Docker"],
    impact: "Zero data leakage and 40% faster internal data retrieval.",
  },
  {
    title: "VDI Automation Bot",
    description:
      "Selenium-based autonomous agents running inside secure Client VDI environments.",
    tags: ["Selenium", "Python", "VDI", "Automation"],
    impact: "100% accuracy in high-volume form-filling workflows.",
  },
  {
    title: "Smart Supply Chain",
    description:
      "Real-time delivery management and tracker for large scale bakery & water supply.",
    tags: ["React", "Node.js", "MongoDB", "AWS"],
    impact: "Managed weekly/monthly cost analytics and live tracking.",
  },
];

export default function Projects() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-black">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 px-12">
          <div className="flex flex-col justify-center min-w-[400px]">
            <h2 className="text-5xl font-black text-white italic">
              SELECTED PROJECTS
            </h2>
            <p className="text-gray-500 mt-4">
              Scroll to see engineering impact
            </p>
          </div>

          {myProjects.map((proj, index) => (
            <div key={index} className="w-[450px] h-[550px] shrink-0">
              <ProjectCard {...proj} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
