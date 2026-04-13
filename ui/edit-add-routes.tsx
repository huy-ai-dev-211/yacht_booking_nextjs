'use client';
import { useState } from 'react';
import { RoutesTable } from './table/table';
import { RouteEditAddProps } from '#/types/RouteTypes';

// Just get it where the employee info for a selected employee is outputting to the console.

// export  const DropdownUsersSwiper({ initialEmployees }: IndexProps, initialWorkTime: any, initialRoutes: any) {
export const EditAddRoutes: React.FC<RouteEditAddProps> = ({
  initialRoutes,
  initialEmployees,
}) => {
  console.log(23, initialRoutes);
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
      <RoutesTable
        initialRoutes={initialRoutes}
        initialEmployees={initialEmployees}
      />
    </>
  );
};
