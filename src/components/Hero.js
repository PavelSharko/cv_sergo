'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export default function Hero() {
    const { t, language } = useLanguage();

    return (
        <section className="relative min-h-screen flex items-start justify-center overflow-hidden bg-background pt-32 md:pt-40">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-background to-background pointer-events-none" />

            <div className="container px-4 mx-auto grid lg:grid-cols-2 gap-12 items-start relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="order-2 lg:order-1"
                >
                    <div className="inline-block px-4 py-2 mb-4 rounded-full bg-secondary/30 border border-secondary/50 text-sm font-medium text-accent-foreground backdrop-blur-sm">
                        {t.hero.badge}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                        {t.hero.title} <br />
                        <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">
                            {t.hero.titleHighlight}
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                        {t.hero.description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a
                            href={language === 'ru' ? '/cv_ru.pdf' : '/cv_en.pdf'}
                            download
                            target="_blank"
                            className="px-8 py-3 rounded-lg bg-primary hover:bg-primary/90 text-white font-semibold transition-all shadow-lg shadow-blue-500/20 active:scale-95 flex items-center justify-center cursor-pointer"
                        >
                            {t.hero.downloadCv}
                        </a>
                        <a
                            href="https://t.me/dev_sharks"
                            target="_blank"
                            className="px-8 py-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 text-white border border-secondary/50 transition-all backdrop-blur-sm flex items-center justify-center active:scale-95"
                        >
                            {t.hero.contactMe}
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="order-1 lg:order-2 flex justify-center"
                >
                    <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-secondary/20 shadow-2xl shadow-primary/20">
                        <Image
                            src="/images/dev-photo.png"
                            alt="Pavel Sharko"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
            >
                <ArrowDown className="w-6 h-6" />
            </motion.div>
        </section>
    );
}
