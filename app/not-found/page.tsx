'use server'
import prisma from "#/lib/prismadb";
import { type WorkTime, type Employees, type Routes } from '@prisma/client';
import SettingsComponent from "./SettingsComponent";

export default async function Page() {

  // Here I have to get the id of the employee, the employeeId 
  const initialWorkTime: WorkTime[] = await prisma.workTime.findMany();
  // console.log(initialWorkTime);
  const initialEmployees: Employees[] = await prisma.employees.findMany();
  // console.log(initialEmployees);
  const initialRoutes: Routes[] = await prisma.routes.findMany();

  return (
    <div className="prose prose-sm prose-invert max-w-none">
      <div className="space-y-10 text-white relative z-0">
        <div className="space-y-5">
          <h2>Settings Page</h2>
          <p>On this page there will be a org switcher and other information
            about the user including payment status and other settings.
          </p>
          <SettingsComponent />
        </div>
      </div>
    </div>
  );
}
