import { motion } from 'framer-motion';
import { Card } from '../components/Card';
import { experienceData } from '../data/portfolio';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-linen/20 border-y border-clay/5 relative">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-clay"
          >
            03 / Career Chronology
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-medium text-mocha mt-2"
          >
            Work Experience
          </motion.h2>
        </div>

        {/* Experience Timeline/List */}
        <div className="flex flex-col gap-8 relative before:absolute before:top-0 before:bottom-0 before:left-0 md:before:left-1/2 before:w-[1px] before:bg-clay/10">
          {experienceData.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={exp.id} 
                className={`flex flex-col md:flex-row items-stretch gap-8 relative w-full ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-rosewood border-4 border-linen transform -translate-x-[7.5px] md:-translate-x-2 top-8 z-10 shadow-sm" />

                {/* Content block */}
                <div className="w-full md:w-[46%] pl-6 md:pl-0">
                  <Card delay={index * 0.2} className="h-full !p-8 bg-linen/40 border border-clay/5 hover:border-rosewood/25 duration-300">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-display font-semibold text-lg text-mocha">
                          {exp.role}
                        </h3>
                        <span className="font-body text-sm font-medium text-rosewood">
                          {exp.company}
                        </span>
                      </div>
                      <span className="font-body text-xs font-semibold text-clay px-3 py-1 bg-clay/5 rounded-full border border-clay/10">
                        {exp.period}
                      </span>
                    </div>

                    <p className="font-body text-sm text-mocha/70 mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    <ul className="flex flex-col gap-2.5">
                      {exp.points.map((point, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-xs font-body text-mocha/80 leading-relaxed">
                          <span className="text-rosewood select-none mt-1">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>

                {/* Spacing holder for desktop grid symmetry */}
                <div className="hidden md:block w-[46%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
