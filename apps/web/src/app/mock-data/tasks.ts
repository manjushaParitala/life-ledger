import { addDays, subDays } from 'date-fns';

export type TaskPriority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  due?: Date;
  priority: TaskPriority;
  list: 'Home' | 'Work' | 'Errands' | 'Family';
  done: boolean;
}

export const getMockTasks = (today = new Date()): Task[] => [
  {
    id: 't1',
    title: 'Renew car insurance',
    due: addDays(today, 4),
    priority: 'high',
    list: 'Errands',
    done: false,
  },
  {
    id: 't2',
    title: 'Book PSK appointment for passport',
    due: addDays(today, 10),
    priority: 'high',
    list: 'Errands',
    done: false,
  },
  {
    id: 't3',
    title: 'Pay electricity bill',
    due: subDays(today, 1),
    priority: 'high',
    list: 'Home',
    done: false,
  },
  {
    id: 't4',
    title: 'Call plumber about kitchen tap',
    due: addDays(today, 1),
    priority: 'medium',
    list: 'Home',
    done: false,
  },
  {
    id: 't5',
    title: "Order Amma's birthday cake",
    due: addDays(today, 6),
    priority: 'medium',
    list: 'Family',
    done: false,
  },
  {
    id: 't6',
    title: 'Submit expense report',
    due: addDays(today, 2),
    priority: 'medium',
    list: 'Work',
    done: false,
  },
  {
    id: 't7',
    title: 'Return library books',
    priority: 'low',
    list: 'Errands',
    done: false,
  },
  {
    id: 't8',
    title: 'Clean out old emails',
    priority: 'low',
    list: 'Work',
    done: true,
  },
  {
    id: 't9',
    title: 'Water the plants',
    priority: 'low',
    list: 'Home',
    done: true,
  },
];
