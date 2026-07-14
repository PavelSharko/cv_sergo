const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

async function run() {
    // Dynamically import the ES module content
    const module = await import('../src/lib/content.js');
    const content = module.content;

    const fontPath = path.join(__dirname, '../node_modules/roboto-fontface/fonts/roboto/Roboto-Regular.woff');
    const fontBoldPath = path.join(__dirname, '../node_modules/roboto-fontface/fonts/roboto/Roboto-Bold.woff');

    if (!fs.existsSync(fontPath)) {
        throw new Error(`Font not found at ${fontPath}.`);
    }
    console.log(`Using fonts: ${fontPath}`);

    function generatePDF(lang) {
        const doc = new PDFDocument({ margin: 50 });
        const data = content[lang];
        const outputPath = path.join(__dirname, `../public/cv_${lang}.pdf`);

        doc.pipe(fs.createWriteStream(outputPath));

        doc.registerFont('Roboto', fontPath);
        doc.registerFont('Roboto-Bold', fontBoldPath);

        // Header
        const nameStr = lang === 'ru' ? 'СЕРГЕЙ ШАРКО' : 'SERGEY SHARKO';
        doc.font('Roboto-Bold').fontSize(22).text(nameStr);
        doc.moveDown(0.5);

        doc.fontSize(12).fillColor('#666666').text(data.hero.badge);
        doc.moveDown(0.5);

        doc.fontSize(10).fillColor('black').text(`Email: pushkin.02.72@gmail.com | Phone: +79827798023`);
        doc.moveDown(0.2);
        doc.text(lang === 'ru' ? 'г. Тюмень. Зарплатные ожидания: 70 000 — 120 000 руб.' : 'Tyumen, Russia. Salary expectations: 70 000 — 120 000 RUB.');
        doc.moveDown(1.5);

        const addSection = (title, text) => {
            doc.font('Roboto-Bold').fontSize(14).fillColor('black').text(title);
            doc.moveDown(0.5);
            if (text) {
                doc.font('Roboto').fontSize(10).text(text);
                doc.moveDown(1);
            }
        };

        // Profile
        addSection(data.profile.title, data.profile.text);

        // Skills
        doc.font('Roboto-Bold').fontSize(14).text(data.skills.title);
        doc.moveDown(0.5);
        
        data.skills.categories.forEach(category => {
            doc.font('Roboto-Bold').fontSize(11).text(category.title + ':');
            doc.moveDown(0.2);
            doc.font('Roboto').fontSize(10);
            doc.list(category.items, { bulletRadius: 1.5, textIndent: 10 });
            doc.moveDown(0.5);
        });
        doc.moveDown(1);

        // Experience
        doc.font('Roboto-Bold').fontSize(14).text(data.experience.title);
        doc.moveDown(0.5);

        data.experience.jobs.forEach(job => {
            doc.font('Roboto-Bold').fontSize(11).text(job.role);
            doc.fontSize(10).text(job.company);
            doc.fontSize(10).fillColor('#666666').text(job.period);
            doc.fillColor('black');
            doc.moveDown(0.3);

            doc.list(job.points, { bulletRadius: 1.5, textIndent: 10 });
            doc.moveDown(1);
        });

        // Education
        doc.font('Roboto-Bold').fontSize(14).text(data.education.title);
        doc.moveDown(0.5);
        doc.font('Roboto').fontSize(10);
        doc.list(data.education.items, { bulletRadius: 1.5, textIndent: 10 });
        doc.moveDown(1.5);

        // Tasks (Projects)
        doc.font('Roboto-Bold').fontSize(14).text(data.projects.title);
        doc.moveDown(0.5);
        data.projects.items.forEach(proj => {
            doc.font('Roboto-Bold').fontSize(11).text(proj.title);
            doc.font('Roboto').fontSize(10).fillColor('black').text(proj.description);
            doc.moveDown(0.5);
        });

        doc.end();
        console.log(`Generated ${outputPath}`);
    }

    try {
        generatePDF('ru');
        generatePDF('en');
    } catch (e) {
        console.error("Error generating PDF:", e);
    }
}

run();
