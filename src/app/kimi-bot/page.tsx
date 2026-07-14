
import { Hero } from "@/components/offers/Hero";
import { Tariffs } from "@/components/offers/Tariffs";
import { getOffer } from "@/lib/offers";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Kimi Bot Offer',
    description: 'Special offer for Kimi Bot',
};

export default async function KimiBotPage() {
    const offer = await getOffer('kimi-bot');

    if (!offer) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background theme-offers">
            <Hero content={offer.hero} />
            <Tariffs content={offer.tariffs} />

            <footer className="border-t border-white/10 py-12 text-center text-muted-foreground">
                <div className="container mx-auto px-4">
                    <a
                        href="https://sharksbots.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mb-6 inline-block rounded-full bg-white/5 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-white/10"
                    >
                        ЗАКАЗАТЬ РАЗРАБОТКУ АВТОМАТИЗАЦИИ СВОГО БИЗНЕСА
                    </a>
                    <h3 className="mb-2 text-xl font-bold text-white">SharksBots</h3>
                    <p className="mb-2 text-sm text-cyan-400">студия разработки</p>
                    <p className="mx-auto max-w-lg text-sm text-gray-400">
                        Автоматизация. Боты Внедрение ИИ<br />
                        Переведём ваши бизнес‑процессы на новый уровень.
                    </p>
                </div>
            </footer>
        </main>
    );
}
