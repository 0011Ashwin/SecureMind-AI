const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const marked = require('marked');

async function generatePDF() {
  const mdPath = path.join(__dirname, '../docs/PROJECT_WORKFLOW.md');
  const pdfPath = path.join(__dirname, '../docs/PROJECT_WORKFLOW.pdf');

  // Read the markdown file
  const mdContent = fs.readFileSync(mdPath, 'utf8');
  
  // Convert Markdown to HTML
  const html = marked.parse(mdContent);

  // Wrap in a full HTML document with styling
  const fullHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Project Workflow & Advantages</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 40px;
          color: #333;
          line-height: 1.6;
        }
        h1, h2, h3 {
          color: #1a73e8;
          margin-top: 1.5em;
          margin-bottom: 0.5em;
        }
        h1 {
          border-bottom: 2px solid #1a73e8;
          padding-bottom: 10px;
        }
        pre {
          background-color: #f4f4f4;
          padding: 15px;
          border-radius: 5px;
          overflow-x: auto;
        }
        code {
          font-family: 'Courier New', monospace;
          font-size: 0.9em;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
        }
        th, td {
          border: 1px solid #ddd;
          padding: 8px;
          text-align: left;
        }
        th {
          background-color: #f2f2f2;
        }
        .page-break {
          page-break-before: always;
        }
      </style>
    </head>
    <body>
      ${html}
    </body>
    </html>
  `;

  // Launch browser
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();

  // Set HTML content
  await page.setContent(fullHtml, { waitUntil: 'networkidle0' });

  // Generate PDF
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    margin: {
      top: '1cm',
      right: '1cm',
      bottom: '1cm',
      left: '1cm'
    },
    printBackground: true
  });

  await browser.close();
  console.log(`PDF generated successfully at ${pdfPath}`);
}

generatePDF().catch(err => {
  console.error(err);
  process.exit(1);
});