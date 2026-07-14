'use client';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Home() {
    return (
        <main className="min-h-screen bg-background">
            <LanguageSwitcher />
            <Hero />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
        </main>
    );
}
