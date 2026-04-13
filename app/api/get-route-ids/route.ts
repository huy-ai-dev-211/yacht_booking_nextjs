import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from "@prisma/client";
import prisma from "#/lib/prismadb";
import { type WorkTime, Routes } from '@prisma/client';

export async function GET(req: NextRequest, res: NextResponse) {
    if (req.method !== "GET") {
        return NextResponse.json({ message: "Method not allowed" });
    }
    try {
        const uniqueRoutes = await prisma.routes.findMany({
            select: {
                routeIDFromPostOffice: true,
                routeNiceName: true,
                allocatedShifts: true
            },
            distinct: ["routeIDFromPostOffice"]
        });

        // Modify the response data to combine routeIDFromPostOffice and routeNiceName into an array
        const formattedRoutes =
            uniqueRoutes.map(
                route => [route.routeIDFromPostOffice, route.routeNiceName, route.allocatedShifts]);


        return NextResponse.json({ routes: formattedRoutes });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Something went wrong" });
    }
}

