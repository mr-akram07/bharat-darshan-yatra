import { packages } from './packages.js';

const packageMap = Object.fromEntries(packages.map((pkg) => [pkg.id, pkg]));

const rawDepartures = [
  {
    id: 'dep-01',
    departureDate: '16 Jan 2027',
    packageId: 'varanasi-ayodhya-yatra',
    status: 'Open for Enquiry',
    month: 'January 2027'
  },
  {
    id: 'dep-02',
    departureDate: '24 Jan 2027',
    packageId: 'tirupati-balaji-darshan',
    status: 'Scheduled Batch',
    month: 'January 2027'
  },
  {
    id: 'dep-03',
    departureDate: '06 Feb 2027',
    packageId: 'rameswaram-madurai-yatra',
    status: 'Open for Enquiry',
    month: 'February 2027'
  },
  {
    id: 'dep-04',
    departureDate: '18 Feb 2027',
    packageId: 'mathura-vrindavan-yatra',
    status: 'Scheduled Batch',
    month: 'February 2027'
  },
  {
    id: 'dep-05',
    departureDate: '08 Mar 2027',
    packageId: 'vaishno-devi-yatra',
    status: 'Open for Enquiry',
    month: 'March 2027'
  },
  {
    id: 'dep-06',
    departureDate: '21 Mar 2027',
    packageId: 'varanasi-ayodhya-yatra',
    status: 'Scheduled Batch',
    month: 'March 2027'
  },
  {
    id: 'dep-07',
    departureDate: '14 Apr 2027',
    packageId: 'vaishno-devi-yatra',
    status: 'Open for Enquiry',
    month: 'April 2027'
  },
  {
    id: 'dep-08',
    departureDate: '10 May 2027',
    packageId: 'char-dham-yatra',
    status: 'Seasonal Batch',
    month: 'May 2027'
  },
  {
    id: 'dep-09',
    departureDate: '25 May 2027',
    packageId: 'char-dham-yatra',
    status: 'Open for Enquiry',
    month: 'May 2027'
  },
  {
    id: 'dep-10',
    departureDate: '12 Jun 2027',
    packageId: 'char-dham-yatra',
    status: 'Seasonal Batch',
    month: 'June 2027'
  }
];

export const departures = rawDepartures.map((item) => {
  const pkg = packageMap[item.packageId];
  return {
    ...item,
    yatraName: pkg ? pkg.title : item.packageId,
    duration: pkg ? pkg.duration : '',
    category: pkg ? pkg.category : '',
    price: pkg ? pkg.startingPrice : 0
  };
});
