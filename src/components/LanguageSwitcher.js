'use client';
import { useLanguage } from './LanguageProvider';
import { motion } from 'framer-motion';

export default function LanguageSwitcher() {
    const { language, toggleLanguage } = useLanguage();

    return (
        <div className="fixed top-8 right-8 z-50">
            <button
                onClick={toggleLanguage}
                className="flex items-center gap-3 px-6 py-3 rounded-full bg-surface/90 backdrop-blur-xl border border-primary/50 hover:border-primary transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 scale-125 md:scale-150"
            >
                <span className={`text-base font-bold ${language === 'ru' ? 'text-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]' : 'text-muted-foreground'}`}>RU</span>
                <div className="w-0.5 h-6 bg-secondary/50"></div>
                <span className={`text-base font-bold ${language === 'en' ? 'text-primary drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]' : 'text-muted-foreground'}`}>EN</span>
            </button>
        </div>
    );
}
