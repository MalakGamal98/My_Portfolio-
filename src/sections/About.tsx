import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { personalInfo, skillsData } from '../data/portfolio';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-linen/25 border-y border-clay/5 relative">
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
            01 / Professional Profile
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-medium text-mocha mt-2"
          >
            About Me
          </motion.h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Bio/Narrative */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-mocha/80 leading-relaxed font-body">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-lg text-mocha font-light"
            >
              I am a digital artisan specialized in bridging the gap between artistic design systems and robust, semantic software development.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Over the past several years, I have collaborated with agencies and clients globally to translate visual concepts into performant web applications. My philosophy is rooted in clean typography, responsive grids, and subtle, purposeful animations that enhance rather than distract from user workflows.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              When I am not coding or sketching interfaces, I spend time exploring geometric generative art, researching design histories, and tweaking configuration environments to maximize efficiency.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 p-6 border-l-2 border-rosewood bg-rosewood/5 rounded-r-xl"
            >
              <p className="italic text-mocha/90 font-medium">
                "Design is not just what it looks like and feels like. Design is how it works."
              </p>
              <span className="block mt-2 text-xs font-semibold uppercase tracking-wider text-clay">
                — {personalInfo.name}
              </span>
            </motion.div>
          </div>

          {/* Right: Technical Skills */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {skillsData.map((category, index) => (
              <Card key={category.title} delay={index * 0.15}>
                <h3 className="font-display font-medium text-lg text-mocha mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 bg-linen text-mocha border border-clay/10 rounded-full font-body text-xs font-medium hover:border-rosewood transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
