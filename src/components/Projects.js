'use client';
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export default function Projects() {
    const { t } = useLanguage();

    // Helper to map index to layout style, replicating previous hardcoded logic
    const getLayoutStyle = (index) => {
        // 0: SaaS Scanner (col-span-2, gradient 1)
        // 1: AI Assistant (col-span-1, bg-secondary)
        // 2: Review Processing (col-span-1, bg-secondary)
        // 3: Fintech Core (col-span-2, gradient 2)
        if (index === 0) return { col: "md:col-span-2", bg: "bg-gradient-to-br from-blue-900/40 to-slate-900/40" };
        if (index === 1) return { col: "md:col-span-1", bg: "bg-secondary/10" };
        if (index === 2) return { col: "md:col-span-1", bg: "bg-secondary/10" };
        if (index === 3) return { col: "md:col-span-2", bg: "bg-gradient-to-br from-indigo-900/40 to-purple-900/40" };
        return { col: "md:col-span-1", bg: "bg-secondary/10" };
    };

    return (
        <section className="py-20 bg-surface/50">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.projects.title}</h2>
                    <p className="text-muted-foreground">{t.projects.subtitle}</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {t.projects.items.map((project, idx) => {
                        const style = getLayoutStyle(idx);
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className={`p-6 rounded-2xl border border-secondary/20 hover:border-primary/50 transition-all group ${style.col} ${style.bg}`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-xs font-semibold tracking-wider text-primary uppercase">{project.category}</span>
                                    <div className="p-2 rounded-full bg-background/20 group-hover:bg-primary/20 transition-colors">
                                        <Bot className="w-5 h-5 text-gray-300" />
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.description}</p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map(t => (
                                        <span key={t} className="px-2 py-1 text-xs rounded bg-white/5 border border-white/5 text-gray-300">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
