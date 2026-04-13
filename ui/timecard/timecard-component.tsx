'use client';
import { type WorkTime, type Routes, Prisma } from '@prisma/client';
import { GenerateTemplateB } from '#/utils/GenerateTemplateB';
import { Pagination } from 'swiper/modules';
import { useEffect, useState } from 'react';
import { EmployeeShiftInterface } from '#/types/types';
import { Menu, Transition } from '@headlessui/react';

// import { generatePDFTwo } from '#/utils/GeneratePDF';
import { JsonValue } from '@prisma/client/runtime/library';
import Button from '../button';
import { EnidanTemplatePDF } from '#/utils/timecard-templates/enidan/enidan-template';

export const TimeCardComponent = ({
  setWorkTimeTop,
  workTimeTop,
  selectedEmployeeID,
  selectedEmployeeName,
}: {
  setWorkTimeTop: React.Dispatch<React.SetStateAction<WorkTime[]>>;
  workTimeTop: WorkTime[] | (() => WorkTime[]);
  initialRoutes: Routes[] | (() => Routes[]);
  selectedEmployeeID: string;
  selectedEmployeeName: string;
}) => {
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [timeCardTemplate, setTimecardTemplate] = useState<number>(0);
  const [dateRange, setDateRange] = useState<number>(0);

  const GeneratePDFClientSide = (inputSelection: number) => {
    if (inputSelection === 1) {
      // Enidan template
      EnidanTemplatePDF(
        workTimeTop as WorkTime[],
        selectedEmployeeID as string,
      );
    }
    if (inputSelection === 2) {
      // Enidan template
      GenerateTemplateB(
        workTimeTop as WorkTime[],
        selectedMonth as number,
        selectedEmployeeID as string,
        selectedEmployeeName as string,
      );
    }
  };

  return (
    <div>
      {/* <h2>Routes:</h2> */}
      <p>Selected Employee: {selectedEmployeeName}</p>
      <p>Time cards</p>
      <div className="space-y-7">
        <label>Select a template:</label>
        <select
          id="template-select"
          onChange={(e) => {
            e.preventDefault();
            setTimecardTemplate(Number(e.target.value));
          }}
          style={{ backgroundColor: 'black' }}
          defaultValue="1"
        >
          <option value="1">Enidan Trucking</option>
          <option value="2">Standard Template</option>
        </select>
        <p>Select pay period range in days:</p>
        <input
          type="number"
          className="text-gray-900"
          onChange={(e) => setDateRange(Number(e.target.value))}
          min="1"
          max="31"
        />
        <p>Starting on:</p>
        <input className="text-gray-900" type="date" id="dateID" name="date" />
        <div className="relative z-10 inline-block text-left">
          <Button
            onClick={() => GeneratePDFClientSide(timeCardTemplate)}
            className="inline-flex w-full justify-center rounded-md bg-black/20 bg-blue-500 px-4 py-2 text-sm font-bold font-medium text-white text-white hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
          >
            Generate Timecard
          </Button>
        </div>
      </div>
    </div>
  );
};
