const fs = require('fs');
const PDFParser = require("pdf2json");

const pdfParser = new PDFParser(this, 1);

pdfParser.on("pdfParser_dataError", errData => console.error(errData.parserError) );
pdfParser.on("pdfParser_dataReady", pdfData => {
    fs.writeFileSync("src/data/resumeText.ts", "export const resumeText = " + JSON.stringify(pdfParser.getRawTextContent()) + ";");
    console.log("PDF text extracted successfully.");
});

pdfParser.loadPDF("My_data/mrvinayresume.pdf");
