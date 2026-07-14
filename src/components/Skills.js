'use client';
import { motion } from 'framer-motion';
import { useLanguage } from './LanguageProvider';

// We keep the items hardcoded as keys for now, but retrieve the category title from translations
const skillItems = {
    "Core Stack": ["Python", "Java", "n8n", "PostgreSQL", "Docker", "Kafka"],
    "AI & LLM": ["OpenAI API", "Gemini", "RAG Systems", "LangChain/Agents", "Vector DBs"],
    "Backend & DevOps": ["FastAPI", "Spring Boot", "RabbitMQ", "Redis", "Kubernetes", "CI/CD"],
    "Integrations": ["Telegram API", "WhatsApp", "CRM (Bitrix, Amo)", "Google Workspace"]
};

export default function Skills() {
    const { t } = useLanguage();

    return (
        <section className="py-20 bg-surface/50">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.skills.title}</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        {t.skills.subtitle}
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {Object.entries(skillItems).map(([categoryKey, items], idx) => (
                        <motion.div
                            key={categoryKey}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-6 rounded-2xl bg-secondary/10 border border-secondary/20 hover:border-primary/50 transition-colors"
                        >
                            {/* Translate the category title */}
                            <h3 className="text-xl font-semibold mb-4 text-primary">{t.skills.categories[categoryKey]}</h3>
                            <div className="flex flex-wrap gap-2">
                                {items.map(item => (
                                    <span key={item} className="px-3 py-1 rounded-md bg-background/50 border border-white/5 text-sm text-gray-300">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
