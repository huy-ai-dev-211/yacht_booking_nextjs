import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient, Prisma } from '@prisma/client';
import { clerkClient, currentUser, auth } from '@clerk/nextjs';
import { StaticImageData } from 'next/image';

const prisma = new PrismaClient();

export async function POST(req: NextRequest, res: NextResponse) {
  if (req.method !== 'POST') {
    return NextResponse.json({ message: 'Method not allowed' });
  }
  console.log(12);
  try {
    // Parse the JSON from the request body
    const body = await req.json();

    const {
      employeeID,
      employeeName,
      allocatedShifts,
      id,
      dateScheduled,
      routeNiceName,
      routeIDFromPostOffice,
      employeesWorkingInfo,
    } = body;

    const { orgId } = auth();
    console.log(33, orgId);
    console.log(34, allocatedShifts);

    console.log('id: ', id);

    // Try to see if the employee name already exists
    const existingRoute = await prisma.routes.findFirst({
      where: {
        organizationID: orgId || '',
        routeNiceName: routeNiceName as string,
      },
    });

    // This creates it.
    // const timeInput: Prisma.EmployeesCreateInput = {
    const newRoute: Prisma.RoutesCreateInput = {
      dateAddedToCB: new global.Date(),
      img: '',
      organizationID: orgId || '',
      routeNiceName: routeNiceName as string,
      routeIDFromPostOffice: routeIDFromPostOffice,
      assocTrucks: '',
    };

    if (!existingRoute) {
      await prisma.routes.create({ data: newRoute });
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
      data: existingRoute, // Return the updated data
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Something went wrong' });
  }
}
