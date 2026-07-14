import fs from 'fs';
import path from 'path';
import { HeroContent, TariffsContent } from '@/data/default_content';

export interface OfferData {
    hero: HeroContent;
    tariffs: TariffsContent;
    meta: {
        title: string;
        description: string;
    }
}

const offersDirectory = path.join(process.cwd(), 'src/content/offers');

export async function getOffer(slug: string): Promise<OfferData | null> {
    // Проверка безопасности: разрешаем только буквы, цифры, дефис и подчеркивание
    if (!/^[a-zA-Z0-9_-]+$/.test(slug)) {
        console.warn(`[Security Warning] Invalid offer slug: ${slug}`);
        return null;
    }

    const fullPath = path.join(offersDirectory, `${slug}.json`);

    try {
        if (!fs.existsSync(fullPath)) {
            return null;
        }

        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const offerData = JSON.parse(fileContents);

        return offerData;
    } catch (error) {
        console.error(`Error reading offer data for slug ${slug}:`, error);
        return null;
    }
}

export async function getAllOfferSlugs(): Promise<string[]> {
    if (!fs.existsSync(offersDirectory)) {
        return [];
    }

    const fileNames = fs.readdirSync(offersDirectory);
    return fileNames
        .filter(fileName => fileName.endsWith('.json'))
        .map(fileName => fileName.replace(/\.json$/, ''));
}
