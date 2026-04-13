// export interface WorkTimeProps {
//     id: string,
//     earlyMorning: boolean,
//     midMorning: boolean,
//     midDay: boolean,
//     afternoon: boolean;
//     Day: Date;
//     Date: Date;
//     [key: string]: any;
// }

export interface EmployeeShiftInterface {
    selectedEmployeeID: string;
    selectedEmployeeName: string;
    shiftsWorking?: {
        [key: string]: boolean;
    };
};