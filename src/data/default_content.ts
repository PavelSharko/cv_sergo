import { Smartphone, Server, Database, LucideIcon } from "lucide-react";

export interface HeroContent {
    subtitle: string;
    title: {
        line1: string;
        highlight: string;
    };
    description: string;
    buttonText: string;
}

export interface TariffItem {
    title: string;
    price: string;
    description: string;
    iconName: "Smartphone" | "Server" | "Database"; // We store string name for JSON compatibility, mapping later
    features: string[];
    highlight: boolean;
    color: "blue" | "purple" | "cyan";
    details?: string; // Content for the details modal
}

export interface TariffsContent {
    heading: string;
    subheading: string;
    items: TariffItem[];
    notes?: string;
}

export const defaultHeroContent: HeroContent = {
    subtitle: "Для проекта \"Вместе\" (Barter Club)",
    title: {
        line1: "Технологии для",
        highlight: "Доверительного Комьюнити"
    },
    description: "Разработка Telegram-бота для локального бартерного клуба. Прозрачный обмен, внутренняя валюта и автоматизация процессов в современном IT-исполнении.",
    buttonText: "Смотреть Тарифы"
};

export const defaultTariffs: TariffsContent = {
    heading: "Тарифные Планы",
    subheading: "Разработка на Python. Прозрачные условия.",
    items: [
        {
            title: "Базовый 5-7 млн IDR",
            price: "5-7 млн IDR",
            description: "Реализация строго по ТЗ",
            iconName: "Smartphone",
            features: [
                "Разработка бота на Python",
                "Настройка и запуск сервера",
                "БД: Локальные JSON + Google Disk",
                "Работа строго по вашему ТЗ",
                "Без погружения в бизнес-процессы",
                "Без созвонов и тестового бота",
                "🎁 1 месяц сервера в подарок",
                "🎁 Полное обслуживание (1 мес)"
            ],
            highlight: false,
            color: "blue"
        },
        {
            title: "Продвинутый 7-9 млн IDR",
            price: "7-9 млн IDR",
            description: "С консультациями и ТЗ",
            iconName: "Server",
            features: [
                "Все что в пакете Базовый",
                "Подготовка ТЗ по бизнес-логике",
                "120 минут консультаций/созвонов",
                "2 копии бота: Prod + Test",
                "Обновления без пауз основного бота",
                "Система «Анти-падение» (5 мин)",
                "🎁 2 месяца сервера в подарок",
                "🎁 Полное обслуживание (2 мес)"
            ],
            highlight: true,
            color: "purple"
        },
        {
            title: "Максимальный 10-12 млн",
            price: "10-12 млн IDR",
            description: "Postgres и масштабирование",
            iconName: "Database",
            features: [
                "Все что в пакете Продвинутый",
                "БД: PostgreSQL (отдельный сервис)",
                "Сразу готовая архитектура",
                "Не придется переделывать БД потом",
                "Система «Анти-падение»",
                "🎁 3 месяца сервера в подарок",
                "🎁 Полное обслуживание (3 мес)"
            ],
            highlight: false,
            color: "cyan"
        }
    ]
};
