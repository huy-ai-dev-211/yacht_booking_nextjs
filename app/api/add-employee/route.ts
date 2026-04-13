import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient, Prisma } from '@prisma/client';
import { clerkClient, currentUser, auth } from '@clerk/nextjs';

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

    const {
      employeeID,
      employeeName,
      id,
      dateScheduled,
      routeNiceName,
      routeIDFromPostOffice,
      employeesWorkingInfo,
    } = body;

    const { userId, orgId } = auth();
    console.log(35, orgId);

    console.log('id: ', id);

    // Try to see if the employee name already exists
    const existingEmployee = await prisma.employees.findFirst({
      where: {
        organizationID: orgId || '',
        employeeName: employeeName as string,
      },
    });

    // This creates it.
    // const timeInput: Prisma.EmployeesCreateInput = {
    const newEmployee: Prisma.EmployeesCreateInput = {
      employeeId: employeeID,
      employeeName: employeeName,
      dateHired: new global.Date(),
      dateAddedToCB: new global.Date(),
      eligibleRoutes: [],
      img: '',
      organizationID: orgId || '',
    };

    if (!existingEmployee) {
      await prisma.employees.create({ data: newEmployee });
      if (res.ok) {
        console.log('response good');
      }
      if (!res.ok) {
        console.log('response bad');
      }
    }

    return NextResponse.json({
      revalidated: true,
      now: new global.Date(),
      cache: 'no-store',
      data: existingEmployee, // Return the updated data
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Something went wrong' });
  }
}
