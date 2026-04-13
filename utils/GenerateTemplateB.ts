import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { type WorkTime } from '@prisma/client';
import { Prisma } from '@prisma/client';

// Just drawing lines on the side of the table.
export const GenerateTemplateB = async (
  workTimeForEmployee: WorkTime[],
  monthDateInt: number,
  selectedEmployeeID: string,
  selectedEmployeeName: string,
): Promise<any> => {
  // Which employee is it?
  console.log(selectedEmployeeID);

  try {
    // This is basically a database dump.
    console.log(7, workTimeForEmployee);
    const pdfBase64 = await drawBorders(
      workTimeForEmployee,
      monthDateInt,
      selectedEmployeeID,
      selectedEmployeeName,
    ); // Pass the required arguments

    // This is basically a database dump.
    console.log(7, workTimeForEmployee);

    // Convert the base64 string to a Blob
    const pdfBlob = new Blob([Buffer.from(pdfBase64, 'base64')], {
      type: 'application/pdf',
    });

    // Create a URL for the Blob
    const pdfUrl = URL.createObjectURL(pdfBlob);

    // Create an anchor element to trigger the download
    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = 'template_b.pdf';
    a.click();

    // Revoke the URL to free up resources
    URL.revokeObjectURL(pdfUrl);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

// This is dummy simple and needs to be fixed.
// The problem is if it is the first node then

const distinguishEmployeeWorkShifts = (
  workTimeForEmployeeShifts: Prisma.JsonValue,
  selectedEmployeeID: string,
): string[] => {
  // alert(42);
  console.log(43, workTimeForEmployeeShifts);

  if (
    workTimeForEmployeeShifts === null ||
    workTimeForEmployeeShifts === undefined
  ) {
    return [];
  }

  let shiftsArray = [];

  for (let i = 0; i < 4; i++) {
    if ((workTimeForEmployeeShifts as any[])[i]) {
      shiftsArray = (workTimeForEmployeeShifts as any[])[i]['shiftsWorking'];
    }
  }

  if (workTimeForEmployeeShifts) {
    const keys = Object.keys(workTimeForEmployeeShifts);
    for (const key of keys) {
    }
  }

  // const shiftsArray = workTimeForEmployeeShifts[0]["shiftsWorking"];

  const shiftsArrayKeys = Object.keys(shiftsArray);

  console.log(53, shiftsArrayKeys);

  return shiftsArrayKeys;
};

export const drawBorders = async (
  workTimeForEmployee: WorkTime[],
  monthDateInt: number,
  selectedEmployeeID: string,
  selectedEmployeeName: string,
): Promise<string> => {
  const filteredEmployeeNodes: WorkTime[] = workTimeForEmployee.filter(
    (node) => {
      for (const key in node.employeesWorkingInfo as any) {
        if (
          Object.prototype.hasOwnProperty.call(node.employeesWorkingInfo, key)
        ) {
          if (
            (node.employeesWorkingInfo as any)[key].selectedEmployeeID ===
            selectedEmployeeID
          ) {
            return true;
          }
        }
      }
      return false;
    },
  );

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

  page.drawText('Employee Work Times', {
    ...textOptions,
    x: 50,
    y: 800 - 50, // Adjust the y-coordinate to position the text at the top
  });
  page.drawText(selectedEmployeeName, {
    ...textOptions,
    x: 250,
    y: 800 - 50, // Adjust the y-coordinate to position the text at the top
  });
  page.drawText(selectedEmployeeID, {
    ...textOptions,
    x: 400,
    y: 800 - 50, // Adjust the y-coordinate to position the text at the top
  });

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

  page.drawText('Early Morning', {
    ...textOptions,
    x: 140,
    y,
  });
  page.drawText('Mid Morning', {
    ...textOptions,
    x: 240,
    y,
  });
  page.drawText('Mid Day', {
    ...textOptions,
    x: 360,
    y,
  });

  page.drawText('Afternoon', {
    ...textOptions,
    x: 460,
    y,
  });

  y -= lineHeight;

  // Create a Set to store unique dates
  const uniqueDates = new Set();

  // Table Rows
  const sortedEmployeeNodes = filteredEmployeeNodes.sort((a, b) => {
    const dateA = new Date(a.dateScheduled);
    const dateB = new Date(b.dateScheduled);
    return dateA.getTime() - dateB.getTime();
  });
  console.log(119, sortedEmployeeNodes);

  for (const workTime of sortedEmployeeNodes) {
    const inputDate: Date = workTime.dateScheduled;

    const routeIDAffiliated = workTime.routeIDFromPostOffice;
    console.log(197, workTime.routeIDFromPostOffice);

    const date: Date = new Date(inputDate);
    date.setDate(date.getDate() + 1);
    const nextDay: string = date.toISOString().slice(0, 10);
    const formattedDate: Date = new Date(nextDay);

    // Check if the date is already added to the Set
    if (uniqueDates.has(formattedDate.toISOString())) {
      continue; // Skip this iteration if the date is already added
    }

    uniqueDates.add(formattedDate.toISOString()); // Add the date to the Set

    // Turn this into an integer.
    const month = formattedDate.getMonth() + 1;

    // Check if the month is February
    if (month !== monthDateInt) {
      continue; // Skip this iteration if the month is not February
    }

    const dayOfWeek = formattedDate.toLocaleString('en-US', {
      weekday: 'short',
    });
    const dateStr = formattedDate.toLocaleString('en-US', {
      month: 'numeric',
      day: 'numeric',
    });

    const shiftsWorkedCurrentArray = distinguishEmployeeWorkShifts(
      workTime.employeesWorkingInfo,
      selectedEmployeeID,
    );
    console.log(163, shiftsWorkedCurrentArray);

    // for (const shift of shiftsWorkedCurrent) {
    //     const shiftWorked = shift ? 'Worked' : '';
    //     // Perform any desired operations with the shiftWorked value
    //     console.log(shiftWorked);
    // }

    const earlyMorningWorked = shiftsWorkedCurrentArray.includes('earlyMorning')
      ? 'Worked - ' + routeIDAffiliated
      : '';
    const midMorningWorked = shiftsWorkedCurrentArray.includes('midMorning')
      ? 'Worked - ' + routeIDAffiliated
      : '';
    const midDayWorked = shiftsWorkedCurrentArray.includes('midDay')
      ? 'Worked - ' + routeIDAffiliated
      : '';
    const afternoonWorked = shiftsWorkedCurrentArray.includes('afternoon')
      ? 'Worked - ' + routeIDAffiliated
      : '';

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

    page.drawText(earlyMorningWorked, {
      ...textOptions,
      x: 140,
      y,
    });

    page.drawText(midMorningWorked, {
      ...textOptions,
      x: 240,
      y,
    });
    page.drawText(midDayWorked, {
      ...textOptions,
      x: 360,
      y,
    });

    page.drawText(afternoonWorked, {
      ...textOptions,
      x: 460,
      y,
    });

    y -= lineSpacing; // Move to the next row
  }

  const pdfBytes = await pdfDoc.save();
  const pdfBase64 = Buffer.from(pdfBytes).toString('base64');
  return pdfBase64;
};
