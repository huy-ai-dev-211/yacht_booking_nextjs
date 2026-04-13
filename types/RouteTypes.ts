import { type Employees, Routes, WorkTime } from '@prisma/client';
import { JsonObject } from '@prisma/client/runtime/library';

export interface RouteEditAddProps {
  initialEmployees: Employees[];
  initialRoutes: Routes[];
}

export type FormattedRouteType = [string, string, JsonObject | undefined][];
