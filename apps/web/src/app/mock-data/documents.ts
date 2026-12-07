import { addDays, addMonths, subDays } from 'date-fns';

export type DocumentKind =
  'identity' | 'insurance' | 'warranty' | 'vehicle' | 'property' | 'medical';

export interface LedgerDocument {
  id: string;
  name: string;
  kind: DocumentKind;
  holder: string;
  /** Undefined = never expires (e.g. Aadhaar, PAN). */
  expires?: Date;
  fileType: 'PDF' | 'JPG' | 'PNG';
}

export const getMockDocuments = (today = new Date()): LedgerDocument[] => [
  {
    id: 'd1',
    name: 'Aadhaar card',
    kind: 'identity',
    holder: 'Me',
    fileType: 'PDF',
  },
  {
    id: 'd2',
    name: 'PAN card',
    kind: 'identity',
    holder: 'Me',
    fileType: 'JPG',
  },
  {
    id: 'd3',
    name: 'Passport',
    kind: 'identity',
    holder: 'Me',
    expires: addMonths(today, 4),
    fileType: 'PDF',
  },
  {
    id: 'd4',
    name: 'Driving licence',
    kind: 'identity',
    holder: 'Me',
    expires: addDays(today, 21),
    fileType: 'PDF',
  },
  {
    id: 'd5',
    name: 'Health insurance policy',
    kind: 'insurance',
    holder: 'Family',
    expires: addDays(today, 40),
    fileType: 'PDF',
  },
  {
    id: 'd6',
    name: 'Car insurance policy',
    kind: 'vehicle',
    holder: 'Swift',
    expires: addDays(today, 5),
    fileType: 'PDF',
  },
  {
    id: 'd7',
    name: 'LG fridge warranty',
    kind: 'warranty',
    holder: 'Home',
    expires: subDays(today, 12),
    fileType: 'JPG',
  },
  {
    id: 'd8',
    name: 'MacBook AppleCare',
    kind: 'warranty',
    holder: 'Me',
    expires: addMonths(today, 14),
    fileType: 'PDF',
  },
  {
    id: 'd9',
    name: 'Rental agreement',
    kind: 'property',
    holder: 'Home',
    expires: addMonths(today, 7),
    fileType: 'PDF',
  },
  {
    id: 'd10',
    name: 'Blood test report',
    kind: 'medical',
    holder: 'Amma',
    fileType: 'PDF',
  },
];
