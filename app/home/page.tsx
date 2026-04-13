'use server'
// import prisma from "#/lib/prismadb";
import { UserButton } from "@clerk/nextjs";
export default async function Page() {
  // Here I have to get the id of the employee, the employeeId 
  // const initialWorkTime: WorkTime[] = await prisma.workTime.findMany();


  return (
    <div className="space-y-10 text-white relative z-0">
      <div className="space-y-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-gray-1800">
          <h3>Home Page</h3>
        </div>
      </div>
      <UserButton afterSignOutUrl="/" />
      <div className="space-y-5">
        <p>This is contractor buddy, sign-in </p>
      </div>
    </div>
  );
}
