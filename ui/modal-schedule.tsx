// use client
import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { Switch } from '@headlessui/react';
import { type WorkTime } from '@prisma/client';
import Link from 'next/link';
import SummaryModalSchedule from './summary-modal-schedule';
import { SwiperModalScheduleProps } from '#/types/ScheduleTypes';

/**
 * Saves the work time for an employee
 * @param localWorkTimeForEmployee The work time object to save
 * @returns A promise that resolves to a string indicating the update status
 * Last updated: 05/15/2024
 */
const saveWorkTime = async (
  localWorkTimeForEmployee: WorkTime,
  setWorkTimeForEmployee: React.Dispatch<React.SetStateAction<WorkTime>>,
  workTimeForEmployee: WorkTime,
) => {
  try {
    const response = await fetch('/api/work-time', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(localWorkTimeForEmployee),
    });

    // Okay, so this post I need to pipe the return value
    // of them all into /main/schedule.
    if (response.ok) {
      const responseData = await response.json();
      const updatedWorkTime = responseData.data;
      console.log(47, 'response.ok');
      console.log(48, 'Updated work time:', updatedWorkTime);
      // toDo: create context or prop drill up rather than use this arbitrary useState which triggers a useEffect.
      setWorkTimeForEmployee(workTimeForEmployee);
      return updatedWorkTime;
    } else {
      console.error('Error updating work time');
    }
  } catch (error) {
    console.error('Error updating work time', error);
  }
};

/**
 * Component for rendering the modal switches
 */
const ModalSwitches: React.FC<{
  employeeName: string;
  employeeID: string;
  workTimeForEmployee: WorkTime;
  setWorkTimeForEmployee: React.Dispatch<React.SetStateAction<WorkTime>>;
  shiftSlots: any;
}> = ({
  employeeID,
  employeeName,
  workTimeForEmployee,
  setWorkTimeForEmployee,
  shiftSlots,
}) => {
  /**
   * Handles the switch toggle for a shift
   * @param shiftName The name of the shift
   * @param employeeID The ID of the employee
   * @param employeeName The name of the employee
   */
  const handleSwitchToggle = (
    shiftName: string,
    employeeID: string,
    employeeName: string,
  ): void => {
    const isShiftOwner =
      getEmployeeIDForShift(workTimeForEmployee, shiftName) === employeeID;

    if (
      !isShiftOwner &&
      getEmployeeIDForShift(workTimeForEmployee, shiftName)
    ) {
      alert(
        `You cannot switch ${getEmployeeIDForShift(
          workTimeForEmployee,
          shiftName,
        )}'s shift unless you are an admin.`,
      );
      return;
    }

    setWorkTimeForEmployee((prevState) => {
      const employeesWorkingInfo = prevState.employeesWorkingInfo || {};

      const employeeIndex = Object.keys(employeesWorkingInfo).findIndex(
        (key: string) =>
          (
            employeesWorkingInfo[key as keyof typeof employeesWorkingInfo] as {
              selectedEmployeeID?: string;
              selectedEmployeeName?: string;
            }
          )?.selectedEmployeeID === employeeID &&
          (
            employeesWorkingInfo[key as keyof typeof employeesWorkingInfo] as {
              selectedEmployeeID?: string;
              selectedEmployeeName?: string;
            }
          )?.selectedEmployeeName === employeeName,
      );

      const updatedEmployeesWorkingInfo = {
        // @ts-ignore
        ...employeesWorkingInfo,
        [employeeIndex !== -1
          ? employeeIndex
          : Object.keys(employeesWorkingInfo).length]: {
          shiftsWorking: {
            // @ts-ignore
            ...(employeesWorkingInfo[employeeIndex]?.shiftsWorking || {}),
            [shiftName]:
              // @ts-ignore
              !employeesWorkingInfo[employeeIndex]?.shiftsWorking?.[shiftName],
          },
          selectedEmployeeID: employeeID,
          selectedEmployeeName: employeeName,
        },
      };

      return {
        ...prevState,
        employeesWorkingInfo: updatedEmployeesWorkingInfo,
      };
    });
  };

  /**
   * Checks if a shift is assigned to any employee
   * @param workTimeForEmployee The work time object
   * @param shiftName The name of the shift
   * @returns A boolean indicating if the shift is assigned
   */
  const getShift = (
    workTimeForEmployee: WorkTime,
    shiftName: string,
  ): boolean => {
    const employeesWorkingInfo = workTimeForEmployee?.employeesWorkingInfo;

    if (!employeesWorkingInfo || typeof employeesWorkingInfo !== 'object') {
      console.log('employeesWorkingInfo is undefined or not an object');
      return false;
    }

    return Object.values(employeesWorkingInfo).some(
      (employee: any) => employee?.shiftsWorking?.[shiftName],
    );
  };

  /**
   * Gets the employee ID assigned to a specific shift
   * @param workTimeForEmployee The work time object
   * @param shiftName The name of the shift
   * @returns The employee ID assigned to the shift, or false if not assigned
   */
  const getEmployeeIDForShift = (
    workTimeForEmployee: WorkTime,
    shiftName: string,
  ): string | false => {
    const employeesWorkingInfo = workTimeForEmployee?.employeesWorkingInfo;
    // console.log(138, { workTimeForEmployee });

    if (!employeesWorkingInfo || typeof employeesWorkingInfo !== 'object') {
      console.log('employeesWorkingInfo is undefined or not an object');
      return false;
    }

    const employeeWithShift = Object.values(employeesWorkingInfo).find(
      (employee: any) => employee?.shiftsWorking?.[shiftName],
    );
    // @ts-ignore
    return employeeWithShift?.selectedEmployeeID || false;
  };

  // Sort the shifts based on the start time
  const sortedShifts =
    shiftSlots && shiftSlots.allocatedShifts
      ? Object.entries(shiftSlots.allocatedShifts).sort(
          ([, shiftA]: [string, any], [, shiftB]: [string, any]) =>
            shiftA.start.localeCompare(shiftB.start),
        )
      : [];

  return (
    <>
      {sortedShifts.map(
        ([shiftName, shift]: [string, any]) =>
          shift.active === 1 && (
            <div key={shiftName} className="py-8">
              <p>
                Employee:{' '}
                {getEmployeeIDForShift(workTimeForEmployee, shiftName)}
              </p>
              <h3>{shiftName.charAt(0).toUpperCase() + shiftName.slice(1)}:</h3>
              <p>
                {shift.start} - {shift.end}
              </p>
              <Switch
                checked={getShift(workTimeForEmployee, shiftName)}
                onChange={() =>
                  handleSwitchToggle(shiftName, employeeID, employeeName)
                }
                className={`${
                  getShift(workTimeForEmployee, shiftName)
                    ? 'bg-blue-600'
                    : 'bg-gray-200'
                } relative inline-flex h-6 w-11 items-center rounded-full`}
                disabled={
                  getEmployeeIDForShift(workTimeForEmployee, shiftName) !==
                    employeeID &&
                  getEmployeeIDForShift(workTimeForEmployee, shiftName) !==
                    false
                }
              >
                <span
                  className={`${
                    getShift(workTimeForEmployee, shiftName)
                      ? 'translate-x-6'
                      : 'translate-x-1'
                  } inline-block h-4 w-4 transform rounded-full bg-white transition`}
                />
              </Switch>
            </div>
          ),
      )}
    </>
  );
};

/**
 * Component for rendering the modal schedule
 */
const ModalSchedule: React.FC<SwiperModalScheduleProps> = ({
  routeName,
  employeeID,
  employeeName,
  shiftSlots,
  setIsOpen,
  isOpen,
  closeModal,
  workTimeForEmployee,
  setWorkTimeForEmployee,
  selectedDate,
  selectedSwiperInfo,
}) => {
  const [editable, setEditable] = useState(false);
  const [localWorkTimeForEmployee, setLocalWorkTimeForEmployee] =
    useState(workTimeForEmployee);
  const [saveResult, setSaveResult] = useState('');
  const [activeTab, setActiveTab] = useState('details');
  const modalRoot = document.getElementById('modal-root') || document.body;

  /**
   * Effect to manage the body's overflow style when the modal is open or closed
   */
  useEffect(() => {
    const originalOverflow = window.getComputedStyle(document.body).overflow;

    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = originalOverflow;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  const modalClasses = isOpen
    ? 'fixed inset-0 flex items-center justify-center z-50'
    : 'hidden';

  /**
   * Handles the save button click
   */
  const handleSaveButtonClick = async () => {
    try {
      setWorkTimeForEmployee(localWorkTimeForEmployee);
      const result = await saveWorkTime(
        localWorkTimeForEmployee,
        setWorkTimeForEmployee,
        workTimeForEmployee,
      );

      console.log(281, result);
      setSaveResult(result || '');

      setTimeout(() => {
        setSaveResult('');
      }, 2000);
    } catch (error) {
      console.error('Error handling save button click', error);
    }
  };

  // Looks like I need to the id from either one of these:
  console.log(299, workTimeForEmployee.summary);
  console.log(301, selectedSwiperInfo);
  return ReactDOM.createPortal(
    <div className={modalClasses}>
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={() => {
          closeModal();
          setIsOpen(false);
        }}
      ></div>
      <div className="z-50 w-full max-w-2xl rounded-md bg-white p-6 shadow-md">
        <div className="mb-4 flex items-center justify-between">
          <div>
            {editable ? (
              <button
                className="text-blue-500 hover:text-blue-700 focus:outline-none"
                onClick={handleSaveButtonClick}
              >
                {saveResult ? 'Saved!' : 'Save'}
              </button>
            ) : (
              <button
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
                onClick={() => setEditable(true)}
              >
                Edit
              </button>
            )}
          </div>
          <div className="flex flex-col items-center">
            <h2 className="text-xl">{routeName}</h2>
            <h3 className="text-large text-center">
              {selectedDate?.toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </h3>
          </div>
          <div>
            <button
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
              onClick={() => {
                closeModal();
                setIsOpen(false);
              }}
            >
              Close
            </button>
          </div>
        </div>
        <div className="mb-4 border-b border-gray-200">
          <nav className="-mb-px flex">
            <button
              className={`w-1/2 border-b-2 px-1 py-4 text-center text-sm font-medium leading-5 focus:outline-none ${
                activeTab === 'details'
                  ? 'border-blue-600 text-blue-600 focus:border-blue-700 focus:text-blue-800'
                  : 'text-gray-500 hover:border-gray-300 hover:text-gray-700 focus:border-gray-400 focus:text-gray-700'
              }`}
              onClick={() => setActiveTab('details')}
            >
              Details
            </button>
            <button
              className={`w-1/2 border-b-2 px-1 py-4 text-center text-sm font-medium leading-5 focus:outline-none ${
                activeTab === 'summary'
                  ? 'border-blue-600 text-blue-600 focus:border-blue-700 focus:text-blue-800'
                  : 'text-gray-500 hover:border-gray-300 hover:text-gray-700 focus:border-gray-400 focus:text-gray-700'
              }`}
              onClick={() => setActiveTab('summary')}
            >
              Summary
            </button>
          </nav>
        </div>
        {activeTab === 'details' ? (
          <>
            <ModalSwitches
              employeeName={employeeName}
              employeeID={employeeID}
              workTimeForEmployee={
                editable ? localWorkTimeForEmployee : workTimeForEmployee
              }
              setWorkTimeForEmployee={setLocalWorkTimeForEmployee}
              shiftSlots={shiftSlots}
            />
            <div className="mt-4">
              <p>{selectedSwiperInfo}</p>
            </div>
          </>
        ) : (
          <div>
            <SummaryModalSchedule
              id={workTimeForEmployee.id}
              workTimeSummaryForEmployee={workTimeForEmployee.summary}
              shiftSlots={shiftSlots}
              routeID={workTimeForEmployee.routeIDFromPostOffice}
              dateSelection={workTimeForEmployee.dateScheduled}
            />
          </div>
        )}
      </div>
    </div>,
    modalRoot,
  );
};

export default ModalSchedule;
