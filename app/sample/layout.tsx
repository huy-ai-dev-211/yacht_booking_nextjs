import { getCategories } from '#/app/api/categories/getCategories';
import React from 'react';
import { currentUser } from "@clerk/nextjs";
import { TabGroupDynamic } from '#/ui/tab-group-dynamic';

const title = 'Main';
export const metadata = {
  title,
  openGraph: {
    title,
    images: [`/api/og?title=${title}`],
  },
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = await getCategories();

  const user = await currentUser();
  let fullname = "Guest";

  if (user) {
    const { firstName, lastName } = user;
    fullname = (firstName ? `${firstName} ` : "") + (lastName ? lastName : "");
    if (!fullname) fullname = "User"
  }
  return (
    <div className="space-y-3">
      <div className="text-gray-100 space-y-4">
        <h2 className="text-lg">Editing for: {fullname}</h2>
      </div>
      <div className="flex justify-between">
        <TabGroupDynamic
          path="/main"
        />
      </div>
      <div >{children}</div>
    </div>
  );
}
