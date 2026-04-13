import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { type WorkTime } from '@prisma/client';


export const generatePDF = async (workTimeForEmployee: WorkTime[], selectedEmployeeID: string)
    : Promise<string> => {
    // Which employee is it?
    console.log(selectedEmployeeID);



    try {
        // This is basically a database dump.
        console.log(7, workTimeForEmployee);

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


        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([600, 800]);

        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const fontSize = 12;
        const lineHeight = fontSize * 1.5; // Adjust line height for more space between lines

        const textOptions = {
            font,
            size: fontSize,
            color: rgb(0, 0, 0),
        };

        const lineSpacing = fontSize + 10; // Increase this value to add more space between lines

        let y = 800 - 100;
        page.drawText('Employee Work Times', textOptions);
        y -= lineHeight * 2;

        // Table Headers
        page.drawText('Day', {
            ...textOptions,
            x: 50,
            y,
        });

        page.drawText('Date', {
            ...textOptions,
            x: 100,
            y,
        });

        page.drawText('Morning', {
            ...textOptions,
            x: 200,
            y,
        });

        page.drawText('Afternoon', {
            ...textOptions,
            x: 350,
            y,
        });

        y -= lineHeight;

        // Table Rows
        for (const workTime of filteredEmployeeNodes) {

            // Example usage:
            const inputDate: Date = workTime.dateAddedToCB;

            // Parse the date string and create a new Date object
            const date: Date = new Date(inputDate);

            // Increment the date by one day
            date.setDate(date.getDate() + 1);

            // Format the date in the "YYYY-MM-DD" format
            const nextDay: string = date.toISOString().slice(0, 10);


            const formattedDate: Date = new Date(nextDay);

            const dayOfWeek = formattedDate.toLocaleString('en-US', { weekday: 'short' });
            const dateStr = formattedDate.toLocaleString('en-US', { month: 'numeric', day: 'numeric' });

            // Just wrong, but working on it.
            const morningWorked = workTime.employeesWorkingInfo ? 'Worked' : '';
            const afternoonWorked = workTime.employeesWorkingInfo ? 'Worked' : '';

            page.drawText(dayOfWeek, {
                ...textOptions,
                x: 50,
                y,
            });

            page.drawText(dateStr, {
                ...textOptions,
                x: 100,
                y,
            });

            page.drawText(morningWorked, {
                ...textOptions,
                x: 200,
                y,
            });

            page.drawText(afternoonWorked, {
                ...textOptions,
                x: 350,
                y,
            });

            y -= lineSpacing; // Move to the next row
        }

        const pdfBytes = await pdfDoc.save();
        const pdfBase64 = Buffer.from(pdfBytes).toString('base64');
        return pdfBase64;
    } catch (error) {
        console.error('Error generating PDF:', error);
        throw error;
    }
};





export const EnidanTemplatePDF = async (workTimeTop: WorkTime[], selectedEmployeeID: string) => {
    console.log(207, selectedEmployeeID);



    // This is how the download is triggered. 
    try {
        // Figure this out.
        const pdfBase64 = await generatePDF(workTimeTop, selectedEmployeeID);

        // Convert the base64 string to a Blob
        const pdfBlob = new Blob([Buffer.from(pdfBase64, 'base64')], { type: 'application/pdf' });

        // Create a URL for the Blob
        const pdfUrl = URL.createObjectURL(pdfBlob);

        // Create an anchor element to trigger the download
        const a = document.createElement('a');
        a.href = pdfUrl;
        a.download = 'employee_times.pdf';
        a.click();

        // Revoke the URL to free up resources
        URL.revokeObjectURL(pdfUrl);
    } catch (error) {
        console.error('Error generating PDF:', error);
    }
};




