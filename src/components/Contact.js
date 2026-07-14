'use client';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export default function Contact() {
    const { t, language } = useLanguage();

    return (
        <footer className="py-20 bg-background border-t border-secondary/20">
            <div className="container px-4 mx-auto grid md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-3xl font-bold mb-6">{t.contact.title}</h2>
                    <p className="text-muted-foreground mb-8 max-w-md">
                        {t.contact.description}
                    </p>
                    <div className="flex gap-4">
                        {language === 'ru' ? (
                            <a href="https://vk.com/rybacop123" target="_blank" className="px-6 py-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 transition-colors flex items-center gap-2 font-medium">
                                ВКонтакте
                            </a>
                        ) : (
                            <a href="https://t.me/Cherchunya" target="_blank" className="px-6 py-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 transition-colors flex items-center gap-2 font-medium">
                                Telegram
                            </a>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-secondary/10 text-primary">
                            <Mail className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{t.contact.emailLabel}</p>
                            <a href="mailto:pushkin.02.72@gmail.com" className="text-lg font-medium hover:text-primary transition-colors">pushkin.02.72@gmail.com</a>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-secondary/10 text-primary">
                            <Phone className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{t.contact.mobileLabel}</p>
                            <a href="tel:+79827798023" className="text-lg font-medium hover:text-primary transition-colors">+7 982 779 80 23</a>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-lg bg-secondary/10 text-primary">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{t.contact.locationLabel}</p>
                            <p className="text-lg font-medium">{t.contact.locationValue}</p>
                        </div>
                    </div>
                </div>
            </div>


        </footer>
    );
}
