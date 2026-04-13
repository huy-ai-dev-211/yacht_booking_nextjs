import { type WorkTime } from '@prisma/client';

export interface ShiftSlot {
  end: string;
  start: string;
  active: number;
}

export interface AllocatedShifts {
  [key: string]: ShiftSlot;
}

export interface ShiftSlotsData {
  allocatedShifts: AllocatedShifts;
}

/**
 * Interface for the SwiperModalProps
 */
export interface SwiperModalScheduleProps {
  routeName: any;
  employeeID: string;
  employeeName: string;
  shiftSlots: any;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isOpen: boolean;
  closeModal: () => void;
  workTimeForEmployee: WorkTime;
  setWorkTimeForEmployee: React.Dispatch<React.SetStateAction<WorkTime>>;
  selectedDate: Date | null;
  selectedSwiperInfo: string;
}
