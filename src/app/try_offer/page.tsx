
import { Hero } from "@/components/offers/Hero";
import { Tariffs } from "@/components/offers/Tariffs";

export default function TryOfferPage() {
    return (
        <main className="min-h-screen bg-background theme-offers">
            <Hero />
            <Tariffs />

            <footer className="border-t border-white/10 py-8 text-center text-sm text-muted-foreground">
                <p>&copy; {new Date().getFullYear()} Barter Bot Development. Все права защищены.</p>
                <p className="mt-2 text-xs opacity-50">Специально для проекта "Вместе"</p>
            </footer>
        </main>
    );
}
