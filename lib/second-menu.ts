export type Item = {
    name: string;
    slug: string;
    description?: string;
};

export const secondMenu: { name: string; items: Item[] }[] = [
    {
        name: 'Menu',
        items: [
            {
                name: 'Schedule',
                slug: 'main/schedule',
                description: 'Schedule page.',
            },
            {
                name: 'Time Card',
                slug: 'main/timecard',
                description: 'Generate time card.'
            },
            {
                name: 'Daily Summaries',
                slug: 'main/summary',
                description: 'Daily summaries for the routes.',
            },
            {
                name: 'Settings',
                slug: 'settings',
                description: 'Settings',
            },
            {
                name: 'Routes',
                slug: 'main/routes',
                description: 'Truck Routes',
            },
        ],
    },
];
