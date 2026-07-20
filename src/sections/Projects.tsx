import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { projectsData } from '../data/portfolio';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-[30%] right-[-10%] w-[30vw] h-[30vw] bg-rosewood/10 rounded-full filter blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 text-center md:text-left">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-clay"
          >
            02 / Creative Output
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-medium text-mocha mt-2"
          >
            Featured Projects
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <Card
              key={project.id}
              delay={index * 0.15}
              className="flex flex-col h-full overflow-hidden !p-0 border border-clay/10 group bg-linen/30 hover:border-rosewood/30 hover:bg-linen/50 transition-all duration-300"
            >
              {/* Project Image Wrapper */}
              <div className="relative aspect-[16/10] overflow-hidden bg-clay/10">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mocha/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-grow justify-between gap-6">
                <div>
                  <h3 className="font-display font-medium text-xl text-mocha group-hover:text-rosewood transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-mocha/70 leading-relaxed mb-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-mocha/5 text-mocha/80 rounded-md font-body text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 border-t border-clay/5 pt-4">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-mocha hover:text-rosewood transition-colors group/link"
                      >
                        Live Demo
                        <FiExternalLink size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wider text-mocha/70 hover:text-rosewood transition-colors"
                      >
                        Code
                        <FiGithub size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
