import { Disclosure, Switch } from '@headlessui/react'
import { type Employees, Routes, WorkTime } from '@prisma/client';
import { ChevronUpIcon } from '@heroicons/react/solid';
import { RouteEditAddProps } from '#/types/RouteTypes';
import { useState } from 'react'

export const RoutesTable: React.FC<RouteEditAddProps> =
    ({ initialRoutes, initialEmployees }) => {
        const [enabled, setEnabled] = useState(false)
        console.log(9, initialRoutes)
        // export default function RoutesTable() {
        return (
            <div className="w-full px-4 pt-16">
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-1800">
                    <h2>Routes:</h2>
                </div>
                <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-2">
                    {/* Map over the initialRoutes array */}
                    {initialRoutes.map((route) => {
                        return (
                            <div key={route.id} className="mt-2">
                                <Disclosure as="div">
                                    {({ open }) => (
                                        <>
                                            <Disclosure.Button className="flex w-full justify-between rounded-lg bg-purple-100 px-4 py-2 text-left text-sm font-medium text-purple-900 hover:bg-purple-200 focus:outline-none focus-visible:ring focus-visible:ring-purple-500/75">
                                                <span>{route.routeNiceName}</span>
                                                <ChevronUpIcon
                                                    className={`${open ? 'rotate-180 transform' : ''
                                                        } h-5 w-5 text-purple-500`}
                                                />
                                            </Disclosure.Button>
                                            <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500">
                                                {route.routeNiceName}
                                                <br />
                                                <Switch
                                                    checked={enabled}
                                                    onChange={setEnabled}
                                                    className={`${enabled ? 'bg-teal-900' : 'bg-teal-700'}
          relative inline-flex h-[38px] w-[74px] shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2  focus-visible:ring-white/75`}
                                                >
                                                    <span className="sr-only">Use setting</span>
                                                    <span
                                                        aria-hidden="true"
                                                        className={`${enabled ? 'translate-x-9' : 'translate-x-0'}
            pointer-events-none inline-block h-[34px] w-[34px] transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out`}
                                                    />
                                                </Switch>


                                            </Disclosure.Panel>
                                        </>
                                    )}
                                </Disclosure>
                            </div>
                        );
                    })}
                </div>
            </div>
        )
    }
