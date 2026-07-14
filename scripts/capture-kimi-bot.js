const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

async function captureKimiBot() {
    const url = process.env.CAPTURE_URL || 'https://cv.sharksbots.com/kimi-bot';
    const outDir = path.join(__dirname, '../public/captures');

    await ensureDir(outDir);

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const pngPath = path.join(outDir, `kimi-bot-full-${timestamp}.png`);
    const pdfPath = path.join(outDir, `kimi-bot-full-${timestamp}.pdf`);

    console.log(`Opening ${url}`);

    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    try {
        const page = await browser.newPage();

        // Ширина под десктоп-лендинг
        await page.setViewport({ width: 1440, height: 900 });

        await page.goto(url, {
            waitUntil: 'networkidle0',
            timeout: 120000,
        });

        // Немного подождать, если есть анимации/ленивая подгрузка
        await page.waitForTimeout(2000);

        // PNG во всю длину страницы
        await page.screenshot({
            path: pngPath,
            fullPage: true,
        });

        // Многостраничный PDF с фоном
        await page.pdf({
            path: pdfPath,
            printBackground: true,
            format: 'A4',
        });

        console.log('Saved PNG:', pngPath);
        console.log('Saved PDF:', pdfPath);
    } finally {
        await browser.close();
    }
}

captureKimiBot().catch((err) => {
    console.error('Capture failed:', err);
    process.exit(1);
});

