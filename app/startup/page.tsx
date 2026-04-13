'use server'
import prisma from "#/lib/prismadb";
import { type WorkTime, type Employees, type Routes } from '@prisma/client';
import SettingsComponent from "./SettingsComponent";
import { ExternalLink } from '#/ui/external-link';
import Link from 'next/link';
import { InternalLink } from "#/ui/internal-link";

export default async function Page() {
  // Here I have to get the id of the employee, the employeeId 
  const initialWorkTime: WorkTime[] = await prisma.workTime.findMany();
  // console.log(initialWorkTime);
  const initialEmployees: Employees[] = await prisma.employees.findMany();
  // console.log(initialEmployees);
  const initialRoutes: Routes[] = await prisma.routes.findMany();

  return (

    <div className="prose prose-sm prose-invert max-w-none">
      <h1 className="text-xl font-bold">Startup Page</h1>

      <ul>
        <li>
          <h3>You are currenlty <b>NOT</b> affiliated with any organizations.</h3>
        </li>
        <li>
          Wait for the organization to send you an invitation, create an organization or
          or continue to the app.
        </li>
      </ul>

      <div className="flex gap-2">
        <InternalLink href="/main/" >
          Continue to App
        </InternalLink>
        <InternalLink href="/main/" >
          Create Organization
        </InternalLink>
      </div>
    </div>
  );
}
