'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export default function Hero() {
    const { t, language } = useLanguage();
    const [showContactModal, setShowContactModal] = useState(false);

    return (
        <section className="relative flex items-start justify-center overflow-hidden bg-background pt-32 pb-12 md:pt-40 md:pb-16">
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
                    <p className="text-lg md:text-xl text-muted-foreground mb-4 max-w-lg leading-relaxed">
                        {t.hero.description}
                    </p>
                    <p className="text-lg md:text-xl font-medium text-primary mb-8 bg-primary/10 inline-block px-4 py-2 rounded-lg border border-primary/20 shadow-sm">
                        {t.hero.salary}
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
                        <button
                            onClick={() => setShowContactModal(true)}
                            className="px-8 py-3 rounded-lg bg-secondary/20 hover:bg-secondary/30 text-white border border-secondary/50 transition-all backdrop-blur-sm flex items-center justify-center active:scale-95"
                        >
                            {t.hero.contactMe}
                        </button>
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
                            src="/images/sergo_cv_photo.png"
                            alt="Sergey Sharko"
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

            <AnimatePresence>
                {showContactModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowContactModal(false)}>
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-background border border-secondary/30 p-8 rounded-2xl shadow-2xl max-w-sm w-full relative"
                            onClick={e => e.stopPropagation()}
                        >
                            <button 
                                className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors rounded-full hover:bg-secondary/20"
                                onClick={() => setShowContactModal(false)}
                                aria-label="Close"
                            >
                                ✕
                            </button>
                            <h3 className="text-2xl font-bold mb-6">{t.hero.contactMe}</h3>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Телефон / Phone</p>
                                    <a href="tel:+79827798023" className="text-lg font-medium text-primary hover:underline">+7 (982) 779-80-23</a>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                                    <a href="mailto:pushkin.02.72@gmail.com" className="text-lg font-medium text-primary hover:underline">pushkin.02.72@gmail.com</a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
