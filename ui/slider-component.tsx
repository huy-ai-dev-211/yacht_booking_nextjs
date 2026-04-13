'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { type WorkTime, type Routes } from '@prisma/client';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import '#/styles/component-styles/styles.css';
import ModalSchedule from '#/ui/modal-schedule';

import { useEffect, useState } from 'react';
import { getActiveShifts } from '#/utils/ScheduleFns';
import { set } from 'date-fns';

const sliderIterator = 20;

export const SliderComponent = ({
  initialRoutes,
  selectedEmployeeID,
  selectedEmployeeName,
}: {
  initialRoutes: Routes[] | (() => Routes[]);
  selectedEmployeeID: string;
  selectedEmployeeName: string;
}) => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedSwiperInfo, setSelectedSwiperInfo] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedRouteName, setSelectedRouteName] = useState<string | null>(
    null,
  );
  const [shiftSlots, setShiftSlots] = useState<any>();
  const [workTimeForEmployee, setWorkTimeForEmployee] = useState<WorkTime>({
    id: '',
    summary: {},
    // @ts-ignore
    routeNiceName: '',
    routeIDFromPostOffice: '',
    employeesWorkingInfo: {},
    organizationID: '',
    dateScheduled: new Date(),
    dateAddedToCB: new Date(),
  });
  console.log(43, 'slider-component', workTimeForEmployee);
  const [workTimeTop, setWorkTimeTop] = useState<WorkTime[]>([]);

  useEffect(() => {
    console.log(46);
    const fetchWorkTime = async () => {
      try {
        const response = await fetch('/api/get-work-time', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache',
          },
        });

        if (response.ok) {
          const responseData = await response.json();
          setWorkTimeTop(responseData);
        } else {
          console.error('Error updating work time');
        }
      } catch (error) {
        console.error('Error updating work time', error);
      }
    };

    console.log(69, 'useEffect slider-component', workTimeForEmployee);
    fetchWorkTime();
  }, [workTimeForEmployee]);

  console.log(69, initialRoutes);
  const findRelevantEmployeeInfo = (
    workTimeArray: WorkTime[],
    loopRelevantRoute: string,
    date: Date,
  ) => {
    const relevantEmployeesWorkInfo = workTimeArray.find((item) => {
      const routeMatch = loopRelevantRoute === item.routeIDFromPostOffice;
      const dateMatch =
        new Date(item.dateScheduled).toDateString() === date.toDateString();

      return routeMatch && dateMatch;
    });

    const employeeMatchedRelevantInfo = relevantEmployeesWorkInfo
      ? // @ts-ignore
        Object.values(relevantEmployeesWorkInfo.employeesWorkingInfo)
      : [];

    return { relevantEmployeesWorkInfo, employeeMatchedRelevantInfo };
  };

  const hasTrueShiftForEmployee = (employee: any): boolean => {
    return (
      employee &&
      employee.shiftsWorking &&
      Object.values(employee.shiftsWorking).some((shift) => shift === true)
    );
  };

  const getEmployeeIDsWithTrueShift = (employeesData: any[]): string[] => {
    return employeesData
      .filter((employee) => hasTrueShiftForEmployee(employee))
      .map((employee) => employee.selectedEmployeeID);
  };

  const checkTrueShiftForEmployee = (
    employeeMatchedRelevantInfo: any,
    selectedEmployeeID: string,
  ) => {
    const hasTrueShift = employeeMatchedRelevantInfo.some(
      hasTrueShiftForEmployee,
    );

    const employeeIDsWithTrueShift = getEmployeeIDsWithTrueShift(
      employeeMatchedRelevantInfo,
    );

    const fullTrueForID = employeeIDsWithTrueShift.includes(selectedEmployeeID);

    return { hasTrueShift, fullTrueForID };
  };

  const findShiftsWorking = (
    employeeID: string,
    employeeMatchedRelevantInfo: any,
  ) => {
    return employeeMatchedRelevantInfo.find(
      (employee: any) => employee.selectedEmployeeID === employeeID,
    )?.shiftsWorking;
  };
  function findSelectedRouteName(
    loopRelevantRoute: string,
    initialRoutes: Routes[] | (() => Routes[]),
  ): string | undefined {
    const routes = Array.isArray(initialRoutes)
      ? initialRoutes
      : initialRoutes();

    const matchedRoute = routes.find(
      (route) => route.routeIDFromPostOffice === loopRelevantRoute,
    );

    if (matchedRoute) {
      return matchedRoute.routeNiceName;
    }

    return undefined;
  }

  const handleButtonClick = (
    date: Date,
    loopRelevantRoute: string,
    hasTrueShift: boolean,
    fullTrueForID: boolean,
    relevantEmployeesWorkInfo: WorkTime | undefined,
    thisEmployeeShiftsWorking: any,
  ) => {
    setModalIsOpen(true);
    setSelectedSwiperInfo(date.toDateString());
    setSelectedDate(date);

    // Search for the value for loopRelevantRoute within the initialRoutes array
    // for the array which matches the value of loopRelevantRoute search
    // that same array for the routeNiceName value and set it to the selectedRouteName
    console.log(141, loopRelevantRoute);
    console.log(69, initialRoutes);

    const selectedRouteName = findSelectedRouteName(
      loopRelevantRoute,
      initialRoutes,
    );

    if (selectedRouteName !== undefined) {
      setSelectedRouteName(selectedRouteName);
    } else {
      setSelectedRouteName(null);
    }

    if (hasTrueShift && fullTrueForID && relevantEmployeesWorkInfo) {
      setWorkTimeForEmployee({
        ...relevantEmployeesWorkInfo,
        dateScheduled: date,
        dateAddedToCB: new Date(),
      });
    } else if (relevantEmployeesWorkInfo && !fullTrueForID) {
      setWorkTimeForEmployee({
        ...relevantEmployeesWorkInfo,
        dateScheduled: date,
        dateAddedToCB: new Date(),
      });
    } else {
      setWorkTimeForEmployee({
        summary: {},
        id: '',
        routeIDFromPostOffice: loopRelevantRoute || '',
        employeesWorkingInfo:
          relevantEmployeesWorkInfo?.employeesWorkingInfo || {},
        organizationID: relevantEmployeesWorkInfo?.organizationID || '',
        dateScheduled: date,
        dateAddedToCB: new Date(),
      });
    }
  };

  const generateSlides = (
    workTimeArray: WorkTime[],
    shiftsSlots: any,
    loopRelevantRoute: string,
    selectedEmployeeName: string,
  ) => {
    const slides = [];
    const currentDate = new Date();

    for (let i = -sliderIterator; i <= sliderIterator; i++) {
      const date = new Date();
      date.setDate(currentDate.getDate() + i);

      const { relevantEmployeesWorkInfo, employeeMatchedRelevantInfo } =
        findRelevantEmployeeInfo(workTimeArray, loopRelevantRoute, date);

      const { hasTrueShift, fullTrueForID } = checkTrueShiftForEmployee(
        employeeMatchedRelevantInfo,
        selectedEmployeeID,
      );

      const thisEmployeeShiftsWorking = findShiftsWorking(
        selectedEmployeeID,
        employeeMatchedRelevantInfo,
      );

      slides.push(
        <SwiperSlide
          key={i}
          className={`flex flex-col items-center ${
            hasTrueShift && fullTrueForID ? 'bg-yellow-500' : 'bg-white'
          }`}
        >
          <div className="mb-8 text-center text-black">
            <p>{hasTrueShift && fullTrueForID ? selectedEmployeeName : ''}</p>
            <p>{date.toDateString()}</p>
            {hasTrueShift && fullTrueForID ? <p>Yes</p> : <p>No work</p>}
          </div>
          <button
            onClick={() =>
              handleButtonClick(
                date,
                loopRelevantRoute,
                hasTrueShift,
                fullTrueForID,
                relevantEmployeesWorkInfo,
                thisEmployeeShiftsWorking,
              )
            }
            className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
          >
            View
          </button>
        </SwiperSlide>,
      );
    }

    return slides;
  };

  useEffect(() => {
    if (Array.isArray(initialRoutes)) {
      initialRoutes.forEach((route) => {
        setShiftSlots(route.allocatedShifts);
      });
    }
  }, [initialRoutes]);

  return (
    <>
      {modalIsOpen && (
        <ModalSchedule
          routeName={selectedRouteName}
          setIsOpen={setModalIsOpen}
          isOpen={modalIsOpen}
          closeModal={() => setModalIsOpen(false)}
          selectedSwiperInfo={selectedSwiperInfo}
          employeeName={selectedEmployeeName}
          employeeID={selectedEmployeeID}
          selectedDate={selectedDate}
          workTimeForEmployee={workTimeForEmployee}
          setWorkTimeForEmployee={setWorkTimeForEmployee}
          shiftSlots={shiftSlots}
        />
      )}
      <div>
        <h2>Routes:</h2>
        <p>Selected Employee: </p>
        <p>{selectedEmployeeID}</p>
        <p>{selectedEmployeeName}</p>

        <ul>
          {Array.isArray(initialRoutes) ? (
            initialRoutes.map((route) => (
              <div key={route.id} className="mb-8">
                <div className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {route.routeNiceName}
                </div>
                <Swiper
                  slidesPerView={2}
                  centeredSlides={true}
                  spaceBetween={30}
                  grabCursor={true}
                  initialSlide={sliderIterator}
                  pagination={{
                    clickable: true,
                  }}
                  modules={[Pagination]}
                  className="mb-8"
                >
                  {generateSlides(
                    workTimeTop,
                    route.allocatedShifts,
                    route.routeIDFromPostOffice,
                    selectedEmployeeName,
                  )}
                </Swiper>
              </div>
            ))
          ) : (
            <p>Loading routes...</p>
          )}
        </ul>
      </div>
    </>
  );
};
