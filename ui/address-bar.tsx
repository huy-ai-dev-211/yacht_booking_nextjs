'use client';
import {
  ClerkLoading,
  OrganizationSwitcher,
  useSession,
  useUser
} from "@clerk/nextjs"

import React, { Suspense, use } from 'react';
import { useSearchParams } from 'next/navigation';
import { UserButton } from "@clerk/nextjs";
import { checkUserRole } from "utils/UserUtils";

function Params() {
  const searchParams = useSearchParams()!;
  return null;

}

export function AddressBar() {

  const { session } = useSession();
  const userRole = session ? checkUserRole(session) : null;

  return (
    <div className="flex items-center gap-x-2 p-3.5 lg:px-5 lg:py-3">
      <div className="flex gap-x-1 text-sm font-medium">
        <div>
          <UserButton afterSignOutUrl="/" />
        </div>
        <div>
          <ClerkLoading>Loading ...</ClerkLoading>
          <div className="bg-white">
            <OrganizationSwitcher />
          </div>
        </div>
        <Suspense>
          <Params />
          {/* toDo: make this have role: on it without pre-loading a role: which will get in the way of "Loading..." */}
          <h2 className="text-xl font-medium text-gray-300">
            {userRole}
          </h2>

        </Suspense>
      </div>
    </div>
  );
}
