'use client'


import { Menu, Transition } from '@headlessui/react'
import { Fragment, SVGProps, useEffect, useRef, useState } from 'react'
import { type Employees } from '@prisma/client';

interface FormData {
  employeeName: string;
  dateHired: string;
  dateAddedToCB: Date;
  eligibleRoutes: string;
}

interface IndexProps {
  initialEmployees: Employees[];
}


export default function UsersDropdown({ initialEmployees }: IndexProps) {
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(null);

  return (
    <div className="top-16 w-56 text-right">
      <Menu as="div" className="relative inline-block text-left">
        <div>
          <Menu.Button className="bg-blue-500 text-white font-bold inline-flex w-full justify-center rounded-md bg-black/20 px-4 py-2 text-sm font-medium text-white hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75">
            {selectedEmployee ? selectedEmployee : 'Add User'}
          </Menu.Button>
        </div>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
            {initialEmployees.map((employee) => (
              <div key={employee.employeeId} className="px-1 py-1">
                <Menu.Item>
                  <button
                    onClick={() => setSelectedEmployee(employee.employeeName)}
                    className={`text-gray-900 group flex w-full items-center rounded-md px-2 py-2 text-sm ${selectedEmployee === employee.employeeName
                      ? 'bg-gray-100'
                      : 'hover:bg-gray-100'}`}
                  >
                    {employee.employeeName}
                  </button>
                </Menu.Item>
              </div>
            ))}
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
}
