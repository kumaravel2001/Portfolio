import { motion } from "framer-motion";

interface ProjectProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  impact?: string;
}

export const ProjectCard = ({
  title,
  description,
  tags,
  link,
  impact,
}: ProjectProps) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative flex flex-col justify-between h-full p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-3xl overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-white/[0.07]"
    >
      {/* Background Accent Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/10 blur-[80px] group-hover:bg-purple-500/20 transition-colors" />

      <div>
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-purple-400 transition-colors">
            {title}
          </h3>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </a>
          )}
        </div>

        <p className="text-gray-400 leading-relaxed mb-6 text-sm md:text-base">
          {description}
        </p>

        {impact && (
          <div className="mb-8 p-4 rounded-2xl bg-white/5 border border-white/5">
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-[0.2em] block mb-1">
              Impact Delivered
            </span>
            <p className="text-xs text-gray-300 font-medium italic">
              "{impact}"
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-[10px] font-mono font-bold bg-white/5 border border-white/10 rounded-full text-gray-400 group-hover:text-white group-hover:border-white/20 transition-all"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};
