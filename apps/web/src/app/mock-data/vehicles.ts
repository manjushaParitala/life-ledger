import { addDays, addMonths, subDays } from 'date-fns';

export interface VehicleRenewal {
  label: 'Insurance' | 'PUC' | 'Service' | 'FASTag recharge' | 'RC renewal';
  due: Date;
  note?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: 'car' | 'scooter';
  registration: string;
  odometerKm: number;
  renewals: VehicleRenewal[];
}

export const getMockVehicles = (today = new Date()): Vehicle[] => [
  {
    id: 'v1',
    name: 'Maruti Swift',
    type: 'car',
    registration: 'KA 05 MN 4321',
    odometerKm: 38420,
    renewals: [
      {
        label: 'Insurance',
        due: addDays(today, 5),
        note: 'Star Insurance, agent Ramesh',
      },
      { label: 'PUC', due: addDays(today, 18) },
      { label: 'Service', due: addDays(today, 32), note: 'Every 10,000 km' },
      { label: 'FASTag recharge', due: subDays(today, 2), note: 'Balance ₹85' },
    ],
  },
  {
    id: 'v2',
    name: 'Honda Activa',
    type: 'scooter',
    registration: 'KA 03 HX 9087',
    odometerKm: 12750,
    renewals: [
      { label: 'Insurance', due: addMonths(today, 5) },
      { label: 'PUC', due: addDays(today, 2) },
      { label: 'Service', due: addDays(today, 60) },
    ],
  },
];
