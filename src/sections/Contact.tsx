import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '../components/Button';
import { FormInput, FormTextarea } from '../components/FormInput';
import { personalInfo } from '../data/portfolio';
import { FiMail, FiMapPin, FiCheckCircle } from 'react-icons/fi';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().min(4, { message: 'Subject must be at least 4 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (_data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    reset();
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute bottom-[10%] left-[-10%] w-[35vw] h-[35vw] bg-rosewood/10 rounded-full filter blur-[110px] -z-10" />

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
            04 / Collaboration Channel
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-medium text-mocha mt-2"
          >
            Get In Touch
          </motion.h2>
        </div>

        {/* Form Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 bg-linen/25 border border-clay/10 rounded-2xl p-8 md:p-10">
            <div className="flex flex-col gap-6">
              <h3 className="font-display font-medium text-2xl text-mocha">
                Let's construct something beautiful together.
              </h3>
              <p className="font-body text-sm text-mocha/70 leading-relaxed">
                Whether you have an upcoming project, want to discuss a permanent engineering or design role, or simply wish to connect, drop a message below.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-rosewood/10 border border-rosewood/20 flex items-center justify-center text-rosewood">
                  <FiMail size={18} />
                </div>
                <div>
                  <span className="block font-body text-[10px] uppercase tracking-wider text-clay font-bold">Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="font-body text-sm text-mocha hover:text-rosewood transition-colors">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-rosewood/10 border border-rosewood/20 flex items-center justify-center text-rosewood">
                  <FiMapPin size={18} />
                </div>
                <div>
                  <span className="block font-body text-[10px] uppercase tracking-wider text-clay font-bold">Location</span>
                  <span className="font-body text-sm text-mocha">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-xs text-clay font-body border-t border-clay/10 pt-6">
              Usually responds within 24 hours. No recruitment agencies, please.
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-linen/40 border border-clay/10 rounded-2xl p-8 md:p-10 shadow-sm relative min-h-[450px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormInput
                      label="Your Name"
                      placeholder="e.g. John Doe"
                      error={errors.name?.message}
                      {...register('name')}
                    />
                    <FormInput
                      label="Email Address"
                      type="email"
                      placeholder="e.g. john@example.com"
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>

                  <FormInput
                    label="Subject"
                    placeholder="e.g. Collaboration Proposal"
                    error={errors.subject?.message}
                    {...register('subject')}
                  />

                  <FormTextarea
                    label="Message Content"
                    placeholder="Describe your project, ideas, or requirements here..."
                    error={errors.message?.message}
                    {...register('message')}
                  />

                  <div className="mt-4 flex justify-end">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      disabled={isSubmitting}
                      className="w-full md:w-auto min-w-[150px]"
                    >
                      {isSubmitting ? 'Sending Message...' : 'Send Message'}
                    </Button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center gap-5 py-8"
                >
                  <div className="text-rosewood">
                    <FiCheckCircle size={64} className="stroke-[1.5]" />
                  </div>
                  <h3 className="font-display font-medium text-3xl text-mocha">
                    Message Sent!
                  </h3>
                  <p className="font-body text-sm text-mocha/70 max-w-md leading-relaxed">
                    Thank you for reaching out! Your message was delivered successfully. Aura Vance will get in touch with you shortly.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
