'use client';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export default function Experience() {
    const { t } = useLanguage();

    return (
        <section className="py-20 bg-background">
            <div className="container px-4 mx-auto">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                >
                    {t.experience.title}
                </motion.h2>

                <div className="max-w-4xl mx-auto space-y-12 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-px bg-secondary/30 hidden md:block" />

                    {t.experience.jobs.map((job, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className={`flex flex-col md:flex-row gap-8 items-start ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 mt-2 hidden md:block ring-4 ring-background" />

                            <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                                <div className="bg-secondary/10 p-6 rounded-2xl border border-secondary/20 hover:bg-secondary/20 transition-all">
                                    <h3 className="text-xl font-bold text-white mb-1">{job.role}</h3>
                                    <h4 className="text-primary font-medium mb-3">{job.company}</h4>

                                    <div className={`flex items-center gap-2 text-sm text-muted-foreground mb-4 ${idx % 2 === 0 ? 'md:justify-end' : ''}`}>
                                        <Calendar className="w-4 h-4" />
                                        <span>{job.period}</span>
                                    </div>

                                    <p className="text-gray-400 mb-4">{job.description}</p>

                                    <ul className={`space-y-2 text-sm text-gray-300 ${idx % 2 === 0 ? 'md:items-end' : ''} flex flex-col`}>
                                        {job.points.map((pt, i) => (
                                            <li key={i} className="flex gap-2 items-start">
                                                <span className="text-primary mt-1">•</span>
                                                <span className={`text-left ${idx % 2 === 0 ? 'md:text-right' : ''}`}>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
