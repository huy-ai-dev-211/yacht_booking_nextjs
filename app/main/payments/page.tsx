'use server'
import prisma from "#/lib/prismadb";
import { DropdownUsersTimecard } from "#/ui/dropdown-users-timecard";
import { type WorkTime, type Employees, type Routes } from '@prisma/client';



export default async function Page() {
  return (
    <div className="prose prose-sm prose-invert relative z-0 space-y-4  max-w-none">
      <div className="text-xl font-semibold uppercase tracking-wider text-gray-1800">
        <h2>Payments Page coming soon.</h2>
      </div>
    </div>
  );
}
