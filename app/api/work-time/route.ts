import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient, Prisma, type WorkTime } from '@prisma/client';
import { auth } from '@clerk/nextjs';

const prisma = new PrismaClient();

export async function POST(req: NextRequest, res: NextResponse) {
  if (req.method !== 'POST') {
    return NextResponse.json({ message: 'Method not allowed' });
  }
  try {
    // Parse the JSON from the request body
    const body = await req.json();

    const workTimeToUpdate = 5;
    // Access the properties from the parsed JSON
    const { orgId } = auth();
    console.log(35, orgId);

    const {
      employeeID,
      employeeName,
      id,
      dateScheduled,
      routeNiceName,
      routeIDFromPostOffice,
      employeesWorkingInfo,
    } = body;

    console.log('id: ', id);

    const existingWorkTime = await prisma.workTime.findFirst({
      where: { id }, // Check if the record already exists
    });
    if (existingWorkTime) {
      console.log(
        34,
        "true, id already exists (existingWorkTime), let's try to update it.",
      );
      const updatedWorkTime = await prisma.workTime.update({
        where: { id: existingWorkTime.id },
        data: {
          id: id,
          employeesWorkingInfo: employeesWorkingInfo,
          dateScheduled: dateScheduled,
          dateAddedToCB: new global.Date(),
          routeIDFromPostOffice: routeIDFromPostOffice,
          organizationID: orgId || '',
        },
      });
      if (res.ok) {
        console.log('response good');
      }
      if (!res.ok) {
        console.log('response bad');
      }

      return NextResponse.json({
        revalidated: true,
        now: new global.Date(),
        cache: 'no-store',
        data: updatedWorkTime, // Return the updated data
      });
    }

    if (!existingWorkTime) {
      console.log(255, '!existingWorkTime');
      // This creates it.
      const timeInput: Prisma.WorkTimeCreateInput = {
        employeesWorkingInfo: employeesWorkingInfo,
        dateScheduled: dateScheduled,
        dateAddedToCB: new global.Date(),
        routeIDFromPostOffice: routeIDFromPostOffice,
        organizationID: orgId || '',
      };

      const savedTimeInput = await prisma.workTime.create({ data: timeInput });
      if (res.ok) {
        console.log('response good');
      }
      if (!res.ok) {
        console.log('response bad');
      }

      // Retrieve the updated data from the database
      //
      const justUpdatedWorkTime = await prisma.workTime.findUnique({
        where: { id: savedTimeInput.id },
      });
      const updatedWorkTime: WorkTime[] = await prisma.workTime.findMany({
        where: {
          organizationID: orgId ?? undefined,
        },
      });

      return NextResponse.json({
        revalidated: true,
        now: new global.Date(),
        cache: 'no-store',
        data: updatedWorkTime, // Return the updated data
      });
    }

    return NextResponse.json(workTimeToUpdate);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Something went wrong' });
  }
}
