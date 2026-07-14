const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

// Exact text provided by user for Russian
const cvContent = {
    en: {
        header: {
            name: "PAVEL SHARKO",
            title: "Bot Developer & Backend Engineer | Python, Java, n8n | AI-Powered Automation & Microservices",
            contact: "Moscow, Russia | +7 982 924 01 23 | pushkin.94.72@gmail.com",
            links: "linkedin.com/in/pavelsharko-0555a535b | instagram.com/pavel_sharko_"
        },
        profile: {
            title: "PROFILE",
            text: "Backend Engineer & Bot Developer specializing in AI-Powered Automation & Intelligent Solutions. Full-stack specialist with a strong background in backend development (Java, Microservices, PostgreSQL) and FinTech expertise. Shifted focus to building intelligent automation using Python, n8n, and AI/LLM integrations.\n\nExpertise in building end-to-end solutions: from process analysis to production launch and support. I specialize in selecting and adapting AI solutions to business economics: choosing models by functionality (functionality/budget), designing RAG chains, and optimizing API/infrastructure usage."
        },
        skills: {
            title: "KEY SKILLS",
            items: [
                "Chatbot Development: Telegram, WhatsApp, Instagram (Button flows, Hybrid bots, AI-dialogs, Mini-apps).",
                "AI Integrations: OpenAI, Gemini, YandexGPT, Claude, Grok (AI Agents, Prompt Engineering, RAG, Contextual Retrieval).",
                "Economic AI Selection: LLM/Vector DB selection by price/quality, token optimization, caching, on-prem vs cloud balance.",
                "Logic & Admin Panels: Personal cabinets, CRM panels, Bot management interfaces, funnels and automation control.",
                "API & Webhooks: REST API design and implementation, Integrations with CRM, Payment systems, Marketplaces, Maps, Logistics.",
                "n8n Automation: Complex workflows, Branching, Loops, Error handling, Function/Code Nodes (JS/TS), Cron scenarios.",
                "RAG Systems: pgvector, Embeddings, Context chains, Reranking, Document processing (PDF, Images, Forms).",
                "Backend Development: Python (Async, FastAPI, Aiogram, Pyrogram), Java (Spring Boot, Kafka, RabbitMQ), Microservices Design.",
                "Databases: PostgreSQL, MySQL, Redis, MongoDB; Schema design, Query optimization, Analytical queries.",
                "DevOps: Docker, Docker Compose, Linux Servers (VPS), CI/CD, Monitoring, Alerts, Backups, High Availability.",
                "Integrations (Google/Yandex 360): Sheets, Drive, Docs, Calendar, Forms, Disk, Mail, Tracker.",
                "Queues & Streaming: Kafka, RabbitMQ; Event-driven system design."
            ]
        },
        experience: {
            title: "WORK EXPERIENCE",
            jobs: [
                {
                    role: "Bot Developer / n8n / Python",
                    company: "SharksBots (Self-employed)",
                    period: "July 2024 - Present",
                    description: "Building end-to-end bot and automation solutions using Python, n8n, and AI/LLM integration. Expertise in Telegram/WhatsApp/Instagram chatbots, n8n workflow automation, AI agent development (OpenAI, Gemini, YandexGPT), RAG systems with pgvector, and business process optimization.",
                    points: [
                        "Developed industrial SaaS Telegram scanners for lead generation (Top chats scanning, private groups, real-time message collection).",
                        "Designed complex scenarios in n8n: branching, loops, error handling, JS/TS Code Nodes, external integrations.",
                        "Implemented AI-bots based on LLMs (OpenAI, Gemini) for consulting, request processing, RAG knowledge bases.",
                        "Deployed self-hosted infrastructure: n8n in Docker, PostgreSQL + pgvector, credential management, monitoring.",
                        "Configured integrations with CRMs (Bitrix24, amoCRM), Google Sheets/Drive, Payment systems, Marketplaces.",
                        "Analyzed business processes (AS-IS/TO-BE) and selected optimal toolsets matching client budgets.",
                        "Key Projects: Industrial SaaS Telegram Scanner, Confectionery Order Bot (AI Assistant), Review Processing Automation (CV + LLM)."
                    ]
                },
                {
                    role: "Backend Java Developer",
                    company: "IKBR 'YARINTERBANK' (LLC)",
                    period: "Aug 2023 - Aug 2025",
                    description: "Development of a commission calculation service for transferring legal entities in the investment banking division.",
                    points: [
                        "Developed and supported server-side Java applications (Spring Boot, MVC, Core).",
                        "Implemented microservice architecture using Kafka for financial operations.",
                        "Optimized PostgreSQL queries for high-load tasks and complex analytical selections.",
                        "Managed containers (Kubernetes) and automated builds/dependencies (Gradle).",
                        "Task planning (Jira), documentation (Confluence), code reviews, and architectural discussions.",
                        "Developed target functionality for tariff/service package commission calculations and integration services for Masterdata."
                    ]
                },
                {
                    role: "Java Backend Developer (Custom Development)",
                    company: "Web Studio YASITE Yaroslavl",
                    period: "Feb 2022 - June 2023",
                    description: "Development and integration of interactions with data processing and storage services for various clients.",
                    points: [
                        "Developed media file conversion services and implemented storage (MinIO).",
                        "Designed REST APIs and microservices (RabbitMQ); configured security (Spring Security).",
                        "Optimized PostgreSQL, wrote migrations. Automated deployment (Docker, Kubernetes).",
                        "Configured CI/CD (Maven), wrote tests (JUnit, Mockito, Testcontainers)."
                    ]
                }
            ]
        },
        education: {
            title: "EDUCATION",
            items: [
                "Industrial University of Tyumen - Ph.D. in Engineering / Candidate of Technical Sciences (Sept 2012 - 2023)",
                "Industrial University of Tyumen - Master of Technical Sciences (Sept 2012 - Aug 2016)"
            ]
        }
    },
    ru: {
        header: {
            name: "ПАВЕЛ ШАРКО",
            title: "Разработчик ботов и Backend-инженер | Python, Java, n8n | ИИ-автоматизация и микросервисы",
            contact: "Москва, Россия | +7 982 924 01 23 | pushkin.94.72@gmail.com",
            links: "linkedin.com/in/pavelsharko-0555a535b | instagram.com/pavel_sharko_"
        },
        profile: {
            title: "ПРОФИЛЬ",
            text: "Backend-инженер и разработчик ботов, специализирующийся на ИИ-автоматизации и интеллектуальных решениях. Полнофункциональный специалист с сильной базой в backend-разработке (Java, микросервисы, PostgreSQL) и опытом в FinTech. Сосредоточился на создании интеллектуальной автоматизации с использованием Python, n8n и интеграций ИИ/LLM.\n\nОпыт в создании комплексных решений: от анализа процессов до запуска в production и поддержки. Специализируюсь на выборе и адаптации ИИ-решений с учетом бизнес-экономики: выбор моделей по функциональности (функциональность/бюджет), проектирование RAG-цепочек и оптимизация использования API/инфраструктуры."
        },
        skills: {
            title: "КЛЮЧЕВЫЕ НАВЫКИ",
            items: [
                "Разработка чатботов: Telegram, WhatsApp, Instagram (кнопочные потоки, гибридные боты, ИИ-диалоги, мини-приложения)",
                "ИИ-интеграции: OpenAI, Gemini, YandexGPT, Claude, Grok (ИИ-агенты, инженерия промптов, RAG, контекстный поиск)",
                "Экономичный выбор ИИ: выбор LLM/Vector DB по цене/качеству, оптимизация токенов, кэширование, баланс on-prem vs облако",
                "Логика и панели администратора: личные кабинеты, панели CRM, интерфейсы управления ботом, воронки и контроль автоматизации",
                "API и вебхуки: проектирование и реализация REST API, интеграции с CRM, платежные системы, маркетплейсы, карты, логистика",
                "n8n автоматизация: сложные рабочие процессы, ветвления, циклы, обработка ошибок, функции/Code Nodes (JS/TS), Cron-сценарии",
                "RAG системы: pgvector, встраивания, цепочки контекста, переранжирование, обработка документов (PDF, изображения, формы)",
                "Backend разработка: Python (Async, FastAPI, Aiogram, Pyrogram), Java (Spring Boot, Kafka, RabbitMQ), проектирование микросервисов",
                "Базы данных: PostgreSQL, MySQL, Redis, MongoDB; проектирование схем, оптимизация запросов, аналитические запросы",
                "DevOps: Docker, Docker Compose, Linux-серверы (VPS), CI/CD, мониторинг, оповещения, резервные копии, высокая доступность",
                "Интеграции (Google/Yandex 360): Sheets, Drive, Docs, Calendar, Forms, Disk, Mail, Tracker",
                "Очереди и потоковая обработка: Kafka, RabbitMQ; проектирование систем на основе событий"
            ]
        },
        experience: {
            title: "ОПЫТ РАБОТЫ",
            jobs: [
                {
                    role: "Разработчик ботов / n8n / Python",
                    company: "SharksBots (Самозанятость)",
                    period: "Июль 2024 - по настоящее время",
                    description: "Создание комплексных решений для ботов и автоматизации с использованием Python, n8n и интеграции ИИ/LLM. Опыт в разработке чатботов для Telegram/WhatsApp/Instagram, автоматизации рабочих процессов n8n, разработке ИИ-агентов (OpenAI, Gemini, YandexGPT), RAG-системах с pgvector и оптимизации бизнес-процессов.",
                    points: [
                        "Разработал промышленные SaaS Telegram-сканеры для генерации лидов (сканирование топ-чатов, приватные группы, сбор сообщений в реальном времени)",
                        "Спроектировал сложные сценарии в n8n: ветвления, циклы, обработка ошибок, Code Nodes на JS/TS, внешние интеграции",
                        "Реализовал ИИ-боты на базе LLM (OpenAI, Gemini) для консультирования, обработки запросов, базы знаний RAG",
                        "Развернул self-hosted инфраструктуру: n8n в Docker, PostgreSQL + pgvector, управление учетными данными, мониторинг",
                        "Настроил интеграции с CRM (Bitrix24, amoCRM), Google Sheets/Drive, платежными системами, маркетплейсами",
                        "Проанализировал бизнес-процессы (AS-IS/TO-BE) и выбрал оптимальные инструменты, соответствующие бюджету клиента",
                        "Ключевые проекты: промышленный SaaS Telegram-сканер, бот для оформления заказов с ИИ-ассистентом, автоматизация обработки отзывов (CV + LLM)"
                    ]
                },
                {
                    role: "Backend Java разработчик",
                    company: "ИКБР 'ЯРИНТЕРБАНК' (ООО)",
                    period: "Август 2023 - Август 2025",
                    description: "Разработка сервиса расчета комиссий при переводе юридических лиц в отделе инвестиционного банкинга.",
                    points: [
                        "Разработал и поддерживал серверные приложения на Java (Spring Boot, MVC, Core)",
                        "Реализовал архитектуру микросервисов с использованием Kafka для финансовых операций",
                        "Оптимизировал запросы PostgreSQL для высоконагруженных задач и сложных аналитических выборок",
                        "Управлял контейнерами (Kubernetes) и автоматизировал сборки/зависимости (Gradle)",
                        "Планирование задач (Jira), документирование (Confluence), code review и архитектурные обсуждения",
                        "Разработал целевую функциональность расчета комиссий по тарифам/пакетам услуг и сервисы интеграции для Masterdata"
                    ]
                },
                {
                    role: "Java Backend разработчик (Custom Development)",
                    company: "Веб-студия YASITE Ярославль",
                    period: "Февраль 2022 - Июнь 2023",
                    description: "Разработка и интеграция взаимодействий с сервисами обработки и хранения данных для различных клиентов.",
                    points: [
                        "Разработал сервисы конвертации медиа-файлов и реализовал хранилище (MinIO)",
                        "Проектировал REST API и микросервисы (RabbitMQ); настроил безопасность (Spring Security)",
                        "Оптимизировал PostgreSQL, писал миграции. Автоматизировал развертывание (Docker, Kubernetes)",
                        "Настроил CI/CD (Maven), писал тесты (JUnit, Mockito, Testcontainers)"
                    ]
                }
            ]
        },
        education: {
            title: "ОБРАЗОВАНИЕ",
            items: [
                "Тюменский государственный университет - Ph.D. по инженерным наукам / Кандидат технических наук (Сентябрь 2012 - 2023)",
                "Тюменский государственный университет - Магистр технических наук (Сентябрь 2012 - Август 2016)"
            ]
        }
    }
};

// Use local WOFF fonts from npm package
const fontPath = path.join(__dirname, '../node_modules/roboto-fontface/fonts/roboto/Roboto-Regular.woff');
const fontBoldPath = path.join(__dirname, '../node_modules/roboto-fontface/fonts/roboto/Roboto-Bold.woff');

async function prepareFonts() {
    if (!fs.existsSync(fontPath)) {
        throw new Error(`Font not found at ${fontPath}. Check npm install.`);
    }
    console.log(`Using fonts: ${fontPath}`);
}

function generatePDF(lang) {
    const doc = new PDFDocument({ margin: 50 });
    const data = cvContent[lang];
    const outputPath = path.join(__dirname, `../public/cv_${lang}.pdf`);

    doc.pipe(fs.createWriteStream(outputPath));

    doc.registerFont('Roboto', fontPath);
    doc.registerFont('Roboto-Bold', fontBoldPath);

    // Header
    doc.font('Roboto-Bold').fontSize(22).text(data.header.name);
    doc.moveDown(0.5);

    doc.fontSize(12).fillColor('#666666').text(data.header.title);
    doc.moveDown(0.5);

    doc.fontSize(10).fillColor('black').text(data.header.contact);
    doc.moveDown(0.2);
    doc.fillColor('blue').text(data.header.links);
    doc.moveDown(1.5);

    // Section Helper
    const addSection = (title, content) => {
        doc.font('Roboto-Bold').fontSize(14).fillColor('black').text(title);
        doc.moveDown(0.5);
        if (content) {
            doc.font('Roboto').fontSize(10).text(content);
            doc.moveDown(1);
        }
    };

    // Profile
    addSection(data.profile.title, data.profile.text);

    // Skills
    doc.font('Roboto-Bold').fontSize(14).text(data.skills.title);
    doc.moveDown(0.5);
    doc.font('Roboto').fontSize(10);
    doc.list(data.skills.items, { bulletRadius: 1.5, textIndent: 10 });
    doc.moveDown(1.5);

    // Experience
    doc.font('Roboto-Bold').fontSize(14).text(data.experience.title);
    doc.moveDown(0.5);

    data.experience.jobs.forEach(job => {
        doc.font('Roboto-Bold').fontSize(11).text(job.role);
        doc.fontSize(10).text(job.company);
        doc.fontSize(10).fillColor('#666666').text(job.period); // Removed oblique to avoid needing italic font
        doc.fillColor('black');
        doc.moveDown(0.3);

        doc.font('Roboto').fontSize(10).text(job.description);
        doc.moveDown(0.3);

        doc.list(job.points, { bulletRadius: 1.5, textIndent: 10 });
        doc.moveDown(1);
    });

    // Education
    doc.font('Roboto-Bold').fontSize(14).text(data.education.title);
    doc.moveDown(0.5);
    doc.font('Roboto').fontSize(10);
    doc.list(data.education.items, { bulletRadius: 1.5, textIndent: 10 });

    doc.end();
    console.log(`Generated ${outputPath}`);
}

async function run() {
    try {
        await prepareFonts();
        generatePDF('ru');
        generatePDF('en');
    } catch (e) {
        console.error("Error generating PDF:", e);
    }
}

run();
