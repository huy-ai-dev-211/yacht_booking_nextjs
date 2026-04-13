import { SummarySelection } from '#/ui/summary-selection';
import { auth } from '@clerk/nextjs';
import prisma from '#/lib/prismadb';
import { FormattedRouteType } from '#/types/RouteTypes';
import { JsonValue, JsonObject } from '@prisma/client/runtime/library';

export default async function Page({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { orgId } = auth();

  const currentDate = new Date().toISOString().split('T')[0];
  const initSelectedDate = (searchParams.date as string) || currentDate;
  const initSelectedRoute = searchParams.route as string;

  const uniqueRoutes = await prisma.routes.findMany({
    where: {
      organizationID: orgId ?? undefined,
    },
  });

  const formattedRoutes: [string, string, JsonObject][] = uniqueRoutes.map(
    (route: {
      routeIDFromPostOffice: string;
      routeNiceName: string;
      allocatedShifts: JsonValue;
    }) => [
      route.routeIDFromPostOffice.toString(),
      route.routeNiceName,
      route.allocatedShifts as JsonObject,
    ],
  );

  // Check if both date and route are present in the URL params
  const shouldPerformInitialSearch =
    typeof searchParams.date === 'string' &&
    typeof searchParams.route === 'string';

  return (
    <div className="space-y-4">
      <div className="text-gray-200/100">
        <h2 className="text-xl font-medium">Summary Page</h2>
      </div>
      <SummarySelection
        initRoutes={formattedRoutes}
        initSelectedDate={initSelectedDate}
        initSelectedRoute={initSelectedRoute}
        shouldPerformInitialSearch={shouldPerformInitialSearch}
      />
    </div>
  );
}
