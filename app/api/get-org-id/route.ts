import { NextRequest, NextResponse } from 'next/server';
import { clerkClient, currentUser, auth } from "@clerk/nextjs";

export async function GET(req: NextRequest, res: NextResponse) {

    const { userId, orgId } = auth();
    const currentUser_ = await currentUser();
    const user = userId ? await clerkClient.users.getUser(userId) : null;
    // console.log({ userId, currentUser_, user });
    // console.log(15, user?.privateMetadata);
    console.log(14, orgId);

    if (req.method !== "GET") {
        return NextResponse.json({ message: "Method not allowed" });
    }
    try {
        return NextResponse.json(orgId);
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Something went wrong" });
    }
}
