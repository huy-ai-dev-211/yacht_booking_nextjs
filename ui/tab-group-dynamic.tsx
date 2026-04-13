'use client'
import { Tab } from '#/ui/tab';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';

export type Item = {
  text: string;
  slug?: string;
  segment?: string;
  parallelRoutesKey?: string;
};



export const TabGroupDynamic = ({
  path,
  parallelRoutesKey,
}: {
  path: string;
  parallelRoutesKey?: string;
}) => {

  const items: Item[] = [
    {
      text: 'Main',
    },
    {
      text: 'Schedule',
      slug: 'schedule',
    },
    {
      text: 'Summary',
      slug: 'summary',
    },
    {
      text: 'Payments',
      slug: 'payments',
    },
    {
      text: 'Timecard',
      slug: 'timecard',
    },
    {
      text: 'Routes',
      slug: 'routes',
    },
  ];



  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item) => (
        <Tab
          key={path + item.slug}
          item={item}
          path={path}
          parallelRoutesKey={parallelRoutesKey}
        />
      ))}
    </div>
  );
};
