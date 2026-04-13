'use client';
import { Menu, Transition } from '@headlessui/react';
import { Fragment, useEffect, useState } from 'react';
import { type Employees, Routes, WorkTime } from '@prisma/client';
import { SliderComponent } from './slider-component';
import StandardModal from './standard-modal';
import Link from 'next/link';

interface DropdownUsersSwiperProps {
  initialEmployees: Employees[];
  initialRoutes: Routes[];
  initialWorkTime: WorkTime[];
}

export const DropdownUsersSwiper: React.FC<DropdownUsersSwiperProps> = ({
  initialRoutes,
  initialEmployees,
  initialWorkTime,
}) => {
  const [workTimeTop, setWorkTimeTop] = useState<WorkTime[]>(initialWorkTime);
  const [modalIsOpen, setModalIsOpen] = useState(false);

  // Use the first employee as the default selectedEmployee
  const [selectedEmployeeName, setSelectedEmployeeName] = useState<string>(
    initialEmployees.length > 0 ? initialEmployees[0].employeeName : '',
  );
  const [selectedEmployeeID, setSelectedEmployeeID] = useState<string>(
    initialEmployees.length > 0 ? initialEmployees[0].employeeId : '',
  );

  const closeModal = () => {
    setModalIsOpen(false);
  };

  return (
    <>
      {modalIsOpen && (
        //  I could have workTimeTop up here and then just watch for
        //  a change in workTimeEmployee and then just change the whole of
        //  work time top.
        <StandardModal
          setIsOpen={setModalIsOpen}
          isOpen={modalIsOpen}
          closeModal={closeModal}
        />
      )}

      <div className="top-16 w-56 text-right">
        <Menu as="div" className="relative z-10 inline-block text-left">
          <div>
            <Menu.Button className="inline-flex w-full justify-center rounded-md bg-black/20 bg-blue-500 px-4 py-2 text-sm font-bold  text-white hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75">
              {selectedEmployeeName ? selectedEmployeeName : 'Add User'}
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
                      onClick={() => {
                        setSelectedEmployeeName(employee.employeeName);
                        setSelectedEmployeeID(employee.employeeId);
                      }}
                      className={`group flex w-full items-center rounded-md px-2 py-2 text-sm text-gray-900 ${
                        selectedEmployeeName === employee.employeeName
                          ? 'bg-gray-100'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {employee.employeeName}
                    </button>
                  </Menu.Item>
                </div>
              ))}
              <Menu.Item>
                <button
                  onClick={() => {
                    console.log(109);
                    // @ts-ignore
                    setModalIsOpen(true);
                  }}
                  className={
                    'group flex w-full items-center rounded-md px-2 py-2 text-sm text-gray-900'
                  }
                >
                  Add Employee
                </button>
              </Menu.Item>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>

      <div className="slider-swiper">
        <div className="text-gray-1300 text-xs font-semibold uppercase tracking-wider">
          <Link href="/main/routes">
            <h1 className="text-lg">Add Route</h1>
          </Link>
          <SliderComponent
            initialRoutes={initialRoutes}
            selectedEmployeeID={selectedEmployeeID}
            selectedEmployeeName={selectedEmployeeName}
          />
        </div>
      </div>
    </>
  );
};
