const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function generatePdfs() {
    const url = 'http://localhost:4433';
    const outDir = path.join(__dirname, '../public');

    console.log(`Opening ${url} to generate PDFs...`);

    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    try {
        const page = await browser.newPage();
        
        // Desktop width, but height might be long. PDF handles scrolling pages automatically.
        await page.setViewport({ width: 1440, height: 900 });

        await page.goto(url, {
            waitUntil: 'networkidle0',
            timeout: 120000,
        });

        // Wait for page to fully render (animations etc)
        await new Promise(r => setTimeout(r, 2000));

        // Hide Language Switcher before printing
        await page.evaluate(() => {
            const switcher = document.querySelector('div.fixed.top-8.right-8');
            if (switcher) switcher.style.display = 'none';
            // Also hide the Download buttons in Hero to prevent inception
            const dlButtons = Array.from(document.querySelectorAll('a')).filter(a => a.href.includes('.pdf'));
            dlButtons.forEach(b => b.style.display = 'none');
        });

        // Generate RU PDF
        const ruPdfPath = path.join(outDir, 'cv_ru.pdf');
        await page.pdf({
            path: ruPdfPath,
            printBackground: true,
            format: 'A4',
            margin: { top: '0px', bottom: '0px', left: '0px', right: '0px' }
        });
        console.log('Saved RU PDF:', ruPdfPath);

        // Show switcher again, click to toggle, hide again
        await page.evaluate(() => {
            const switcher = document.querySelector('div.fixed.top-8.right-8');
            if (switcher) switcher.style.display = 'block';
        });

        await page.click('div.fixed.top-8.right-8 button');
        await new Promise(r => setTimeout(r, 1000)); // Wait for toggle and animations

        await page.evaluate(() => {
            const switcher = document.querySelector('div.fixed.top-8.right-8');
            if (switcher) switcher.style.display = 'none';
        });

        // Generate EN PDF
        const enPdfPath = path.join(outDir, 'cv_en.pdf');
        await page.pdf({
            path: enPdfPath,
            printBackground: true,
            format: 'A4',
            margin: { top: '0px', bottom: '0px', left: '0px', right: '0px' }
        });
        console.log('Saved EN PDF:', enPdfPath);

    } finally {
        await browser.close();
    }
}

generatePdfs().catch((err) => {
    console.error('PDF generation failed:', err);
    process.exit(1);
});
