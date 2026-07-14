import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Pavel Sharko | Bot Developer & Backend Engineer",
    description: "Portfolio of Pavel Sharko - Expert in End-to-End Bot Solutions, Python, n8n, and AI Automation.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="dark">
            <body className={inter.className + " bg-background min-h-screen antialiased selection:bg-primary selection:text-white"}>
                <LanguageProvider>
                    {children}
                </LanguageProvider>
            </body>
        </html>
    );
}
