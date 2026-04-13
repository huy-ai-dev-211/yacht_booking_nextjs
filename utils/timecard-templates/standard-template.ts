import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { type WorkTime } from '@prisma/client';


export const GeneratePDFTemplateA = async (workTimeForEmployee: WorkTime[], selectedEmployeeID: string)
    : Promise<any> => {

    alert(5);
    // Which employee is it?
    console.log(selectedEmployeeID);

    try {
        // This is basically a database dump.
        console.log(7, workTimeForEmployee);
        // Figure this out.
        const pdfBase64 = await fillForm();

        // Convert the base64 string to a Blob
        const pdfBlob = new Blob([Buffer.from(pdfBase64, 'base64')], { type: 'application/pdf' });

        // Create a URL for the Blob
        const pdfUrl = URL.createObjectURL(pdfBlob);

        // Create an anchor element to trigger the download
        const a = document.createElement('a');
        a.href = pdfUrl;
        a.download = 'template_a.pdf';
        a.click();

        // Revoke the URL to free up resources
        URL.revokeObjectURL(pdfUrl);

        const filteredEmployeeNodes: WorkTime[] = workTimeForEmployee.filter((node) => {
            for (const key in (node.employeesWorkingInfo as any)) {
                if (Object.prototype.hasOwnProperty.call(node.employeesWorkingInfo, key)) {
                    if ((node.employeesWorkingInfo as any)[key].selectedEmployeeID === selectedEmployeeID) {
                        return true;
                    }
                }
            }
            return false;
        });
        console.log(26, filteredEmployeeNodes);

    } catch (error) {
        console.error('Error generating PDF:', error);
        throw error;
    }
};


async function fillForm() {
    const formUrl = 'https://pdf-lib.js.org/assets/dod_character.pdf'
    const formPdfBytes = await fetch(formUrl).then(res => res.arrayBuffer())

    const marioUrl = 'https://pdf-lib.js.org/assets/small_mario.png'
    const marioImageBytes = await fetch(marioUrl).then(res => res.arrayBuffer())

    const emblemUrl = 'https://pdf-lib.js.org/assets/mario_emblem.png'
    const emblemImageBytes = await fetch(emblemUrl).then(res => res.arrayBuffer())

    const pdfDoc = await PDFDocument.load(formPdfBytes)

    const marioImage = await pdfDoc.embedPng(marioImageBytes)
    const emblemImage = await pdfDoc.embedPng(emblemImageBytes)

    const form = pdfDoc.getForm()

    const nameField = form.getTextField('CharacterName 2')
    const ageField = form.getTextField('Age')
    const heightField = form.getTextField('Height')
    const weightField = form.getTextField('Weight')
    const eyesField = form.getTextField('Eyes')
    const skinField = form.getTextField('Skin')
    const hairField = form.getTextField('Hair')

    const alliesField = form.getTextField('Allies')
    const factionField = form.getTextField('FactionName')
    const backstoryField = form.getTextField('Backstory')
    const traitsField = form.getTextField('Feat+Traits')
    const treasureField = form.getTextField('Treasure')

    const characterImageField = form.getButton('CHARACTER IMAGE')
    const factionImageField = form.getButton('Faction Symbol Image')

    nameField.setText('Mario')
    ageField.setText('24 years')
    heightField.setText(`5' 1"`)
    weightField.setText('196 lbs')
    eyesField.setText('blue')
    skinField.setText('white')
    hairField.setText('brown')

    characterImageField.setImage(marioImage)

    alliesField.setText(
        [
            `Allies:`,
            `  • Princess Daisy`,
            `  • Princess Peach`,
            `  • Rosalina`,
            `  • Geno`,
            `  • Luigi`,
            `  • Donkey Kong`,
            `  • Yoshi`,
            `  • Diddy Kong`,
            ``,
            `Organizations:`,
            `  • Italian Plumbers Association`,
        ].join('\n'),
    )

    factionField.setText(`Mario's Emblem`)

    factionImageField.setImage(emblemImage)

    backstoryField.setText(
        [
            `Mario is a fictional character in the Mario video game franchise, `,
            `owned by Nintendo and created by Japanese video game designer Shigeru `,
            `Miyamoto. Serving as the company's mascot and the eponymous `,
            `protagonist of the series, Mario has appeared in over 200 video games `,
            `since his creation. Depicted as a short, pudgy, Italian plumber who `,
            `resides in the Mushroom Kingdom, his adventures generally center `,
            `upon rescuing Princess Peach from the Koopa villain Bowser. His `,
            `younger brother and sidekick is Luigi.`,
        ].join('\n'),
    )

    traitsField.setText(
        [
            `Mario can use three basic three power-ups:`,
            `  • the Super Mushroom, which causes Mario to grow larger`,
            `  • the Fire Flower, which allows Mario to throw fireballs`,
            `  • the Starman, which gives Mario temporary invincibility`,
        ].join('\n'),
    )

    treasureField.setText(['• Gold coins', '• Treasure chests'].join('\n'))

    // Serialize the PDFDocument to bytes (a Uint8Array)
    const pdfBytes = await pdfDoc.save();
    const pdfBase64 = Buffer.from(pdfBytes).toString('base64');
    return pdfBase64;
    // Trigger the browser to download the PDF document
}





async function drawSvgPaths() {
    const svgPath =
        'M 0,20 L 100,160 Q 130,200 150,120 C 190,-40 200,200 300,150 L 400,90'

    const pdfDoc = await PDFDocument.create()

    const page = pdfDoc.addPage()
    page.moveTo(100, page.getHeight() - 5)

    page.moveDown(25)
    page.drawSvgPath(svgPath)

    page.moveDown(200)
    page.drawSvgPath(svgPath, { borderColor: rgb(0, 1, 0), borderWidth: 5 })

    page.moveDown(200)
    page.drawSvgPath(svgPath, { color: rgb(1, 0, 0) })

    page.moveDown(200)
    page.drawSvgPath(svgPath, { scale: 0.5 })

    const pdfBytes = await pdfDoc.save()
}