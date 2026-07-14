
"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroContent, defaultHeroContent } from "@/data/default_content";

export function Hero({ content = defaultHeroContent }: { content?: HeroContent }) {
    return (
        <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-background px-4 py-24 text-center md:px-8">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute -left-4 -top-4 h-72 w-72 bg-purple-500/20 blur-[100px] rounded-full" />
                <div className="absolute -right-4 top-1/2 h-96 w-96 bg-blue-500/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 bg-cyan-500/10 blur-[80px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-4xl space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mx-auto w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md"
                >
                    <span className="text-4xl font-medium text-cyan-400">
                        {content.subtitle}
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-gradient-to-r from-white via-blue-100 to-gray-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-7xl"
                >
                    {content.title.line1} <br />
                    <span className="text-blue-500">{content.title.highlight}</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl"
                >
                    {content.description}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col items-center justify-center gap-4 sm:flex-row relative z-20"
                >
                    <Button
                        size="lg"
                        className="group text-lg h-12 px-8"
                        onClick={() => document.getElementById('tariffs')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        {content.buttonText}
                        <MoveRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
