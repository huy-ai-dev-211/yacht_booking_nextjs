'use server'
import prisma from "#/lib/prismadb";
import { type WorkTime, type Employees, type Routes } from '@prisma/client';
import { DropdownUsersSwiper } from "#/ui/dropdown-users-swiper";
import { useOrganizationList, clerkClient, currentUser, auth } from "@clerk/nextjs";

export default async function Page() {
  const { userId, orgId } = auth();
  const currentUser_ = await currentUser();
  const user = userId ? await clerkClient.users.getUser(userId) : null;
  // console.log({ userId, currentUser_, user });
  // console.log(15, user?.privateMetadata);

  const initialWorkTime: WorkTime[] = await prisma.workTime.findMany({
    where: {
      organizationID: orgId ?? undefined
    }
  });


  const initialEmployees: Employees[] = await prisma.employees.findMany({
    where: {
      organizationID: orgId ?? undefined
    }
  });
  // console.log(initialEmployees);
  const initialRoutes: Routes[] = await prisma.routes.findMany({
    where: {
      organizationID: orgId ?? undefined
    }
  });
  return (
    <>
      <div className="space-y-10 text-white relative z-0">
        <div className="space-y-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-1800">
            {orgId ? (
              <DropdownUsersSwiper initialRoutes={initialRoutes} initialEmployees={initialEmployees} initialWorkTime={initialWorkTime} />
            ) :
              (
                <div> YOu are not apart of an organization</div>
                // add org switcher and other stuff here.:w
              )
            }
          </div>
        </div>
      </div>
    </>
  );
}
