
"use client";

import { Check, Database, Server, Smartphone, Circle } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { TariffsContent, defaultTariffs, TariffItem } from "@/data/default_content";
import { Modal } from "./ui/modal";
import { useState } from "react";

const iconMap = {
    Smartphone,
    Server,
    Database
};

export function Tariffs({ content = defaultTariffs }: { content?: TariffsContent }) {
    const [activeTariff, setActiveTariff] = useState<TariffItem | null>(null);
    return (
        <section className="container mx-auto px-4 py-24" id="tariffs">
            <div className="mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tight md:text-5xl bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    {content.heading}
                </h2>
                <p className="mt-4 text-muted-foreground">
                    {content.subheading}
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {content.items.map((tariff, index) => {
                    const Icon = iconMap[tariff.iconName];
                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className={cn(
                                "relative flex flex-col h-full overflow-hidden border-muted transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10",
                                tariff.highlight && "border-primary/50 shadow-md shadow-primary/10 bg-card/60 backdrop-blur-xl"
                            )}>
                                {tariff.highlight && (
                                    <div className="absolute -right-12 top-6 rotate-45 bg-primary px-12 py-1 text-xs font-semibold text-white shadow-sm">
                                        Популярный
                                    </div>
                                )}

                                <div className={cn(
                                    "absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none",
                                    tariff.color === "blue" && "bg-gradient-to-b from-blue-500/5 to-transparent",
                                    tariff.color === "purple" && "bg-gradient-to-b from-purple-500/5 to-transparent",
                                    tariff.color === "cyan" && "bg-gradient-to-b from-cyan-500/5 to-transparent"
                                )} />

                                <CardHeader>
                                    <CardTitle className="text-3xl font-bold">{tariff.title}</CardTitle>
                                    <div className="mt-2 flex items-baseline gap-1">
                                        <span className="text-lg font-bold">{tariff.price}</span>
                                    </div>
                                    <CardDescription>{tariff.description}</CardDescription>
                                </CardHeader>

                                <CardContent className="flex-1">
                                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                                        {tariff.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <Circle className="h-2 w-2 shrink-0 fill-primary text-primary mt-2" />
                                                <span className="whitespace-pre-wrap">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>

                                <CardFooter className="flex flex-col gap-3">
                                    <a
                                        href={`https://t.me/dev_sharks?text=${encodeURIComponent(`Здравствуйте, мне интересен пакет "${tariff.title}" в боте сканере и поиска лидов`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full"
                                    >
                                        <Button
                                            className={cn(
                                                "w-full",
                                                tariff.highlight ? "bg-primary hover:bg-primary/90" : "bg-muted hover:bg-muted/80"
                                            )}
                                            variant={tariff.highlight ? "default" : "outline"}
                                        >
                                            Выбрать
                                        </Button>
                                    </a>
                                    {tariff.details && (
                                        <Button
                                            className="w-full border-white/10 text-white/50 hover:bg-white/5 hover:text-white"
                                            variant="ghost"
                                            onClick={() => setActiveTariff(tariff)}
                                        >
                                            Подробнее
                                        </Button>
                                    )}
                                </CardFooter>
                            </Card>
                        </motion.div>
                    )
                })}
            </div>

            {content.notes && (
                <div className="mt-12 rounded-lg border border-white/10 bg-white/5 p-6 text-sm text-muted-foreground whitespace-pre-line">
                    {content.notes}
                </div>
            )}

            <Modal
                isOpen={!!activeTariff}
                onClose={() => setActiveTariff(null)}
                title={activeTariff?.title || ""}
            >
                <div className="whitespace-pre-wrap text-base font-light leading-relaxed">
                    {activeTariff?.details}
                </div>
            </Modal>
        </section>
    );
}

