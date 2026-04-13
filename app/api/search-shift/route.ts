'use server';
import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import prisma from '#/lib/prismadb';
import { type WorkTime } from '@prisma/client';
import { auth } from '@clerk/nextjs';

export async function GET(req: NextRequest, res: NextResponse) {
  if (req.method !== 'GET') {
    return NextResponse.json({ message: 'Method not allowed' });
  }

  const { orgId } = auth();

  const date = req.nextUrl.searchParams.get('date');
  const routeID = req.nextUrl.searchParams.get('routeID');
  console.log(17, date, routeID);

  const dateFilter: Prisma.DateTimeFilter<'WorkTime'> | null = date
    ? {
        gte: new Date(date),
        lt: new Date(new Date(date).getTime() + 24 * 60 * 60 * 1000),
      }
    : null;

  const ISODate = date ? new Date(date).toISOString() : null;

  const initialWorkTime: WorkTime[] = await prisma.workTime.findMany({
    where: {
      organizationID: orgId ?? undefined,
      routeIDFromPostOffice: routeID ?? '',
      dateScheduled: dateFilter ?? undefined,
    },
  });

  if (initialWorkTime.length === 0) {
    console.log('No work time found for the given date and route ID');
    return NextResponse.json({ message: 'No work time found' });
  }

  try {
    const summary = {
      organizationID: orgId,
      date: ISODate,
      routeID: routeID,
      summary: initialWorkTime[0].summary,
      field: initialWorkTime,
      id: initialWorkTime[0].id, // Access id only if initialWorkTime is not empty
    };

    return NextResponse.json(summary);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Something went wrong' });
  }
}

export async function POST(req: NextRequest, res: NextResponse) {
  if (req.method !== 'POST') {
    return NextResponse.json({ message: 'Method not allowed' });
  }

  try {
    // Parse the JSON from the request body
    const body = await req.json();
    console.log('69, body: ', body);

    const workTimeToUpdate = 'message';

    const { orgId } = auth();

    const { id, routeID, summaryObject, dateSelection } = body;

    console.log(74, summaryObject);

    console.log('76, id: ', id);

    if (id === undefined) {
      // The id is nothing but this isn't being fired:
      console.log('76,  id is undefined: ');

      console.log(255, '!existingWorkTime');
      // This creates it.

      const dateStringToISO = new Date(dateSelection).toISOString();

      console.log(88, ' record creation:', routeID, summaryObject);
      const createWorkTimeForSummary = await prisma.workTime.create({
        // Need add URL params to the following:
        data: {
          dateScheduled: dateStringToISO ?? undefined,
          routeIDFromPostOffice: routeID ?? '',
          summary: summaryObject,
          organizationID: orgId || '',
          employeesWorkingInfo: {}, // Add employeesWorkingInfo property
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
        data: createWorkTimeForSummary, // Return the updated data
      });
    }

    if (id !== undefined) {
      const existingSummary = await prisma.workTime.findFirst({
        where: { id: id }, // Check if the record already exists
      });

      if (existingSummary) {
        console.log(
          113,
          "true, id already exists (existingWorkTime), let's try to update it.",
        );
        const updatedWorkTime = await prisma.workTime.update({
          where: { id: id }, // Corrected: Use existingSummary.id instead of entryID
          data: {
            summary: summaryObject,
          },
        });
        if (res.ok) {
          console.log('response good');
        }
        if (!res.ok) {
          console.log('response bad', res);
        }

        return NextResponse.json({
          revalidated: true,
          now: new global.Date(),
          cache: 'no-store',
          data: updatedWorkTime, // Return the updated data
        });
      }
    }

    return NextResponse.json(workTimeToUpdate);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'Something went wrong' });
  }
}
