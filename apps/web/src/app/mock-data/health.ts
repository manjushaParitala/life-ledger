import { addDays, setHours, setMinutes } from 'date-fns';

const at = (d: Date, h: number, m = 0) => setMinutes(setHours(d, h), m);

export interface Appointment {
  id: string;
  doctor: string;
  speciality: string;
  place: string;
  person: string;
  when: Date;
}

export interface Medicine {
  id: string;
  name: string;
  dose: string;
  person: string;
  times: string[];
  daysLeft: number;
}

export interface Checkup {
  id: string;
  name: string;
  person: string;
  due: Date;
}

export const getMockAppointments = (today = new Date()): Appointment[] => [
  {
    id: 'a1',
    doctor: 'Dr. Rao',
    speciality: 'General physician',
    place: 'City Clinic, Indiranagar',
    person: 'Me',
    when: at(addDays(today, 2), 11),
  },
  {
    id: 'a2',
    doctor: 'Dr. Meera Iyer',
    speciality: 'Dentist',
    place: 'Smile Dental, HSR',
    person: 'Me',
    when: at(addDays(today, 9), 17, 30),
  },
  {
    id: 'a3',
    doctor: 'Dr. Sharma',
    speciality: 'Cardiologist',
    place: 'Manipal Hospital',
    person: 'Appa',
    when: at(addDays(today, 14), 10),
  },
];

export const getMockMedicines = (): Medicine[] => [
  {
    id: 'm1',
    name: 'Vitamin D3',
    dose: '60K IU',
    person: 'Me',
    times: ['Sunday 9:00 AM'],
    daysLeft: 28,
  },
  {
    id: 'm2',
    name: 'Metformin',
    dose: '500 mg',
    person: 'Appa',
    times: ['8:00 AM', '8:00 PM'],
    daysLeft: 6,
  },
  {
    id: 'm3',
    name: 'Thyronorm',
    dose: '50 mcg',
    person: 'Amma',
    times: ['7:00 AM'],
    daysLeft: 12,
  },
];

export const getMockCheckups = (today = new Date()): Checkup[] => [
  {
    id: 'c1',
    name: 'Annual health checkup',
    person: 'Me',
    due: addDays(today, 25),
  },
  { id: 'c2', name: 'Eye test', person: 'Amma', due: addDays(today, 4) },
  { id: 'c3', name: 'HbA1c test', person: 'Appa', due: addDays(today, -3) },
];
