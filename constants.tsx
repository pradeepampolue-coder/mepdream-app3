
import { Service, Stat } from './types';

export const SERVICES: Service[] = [
  {
    id: 'mep-om',
    title: 'MEP Engineering Services – O & M',
    description: 'Comprehensive Operation and Maintenance solutions for mechanical, electrical, and plumbing systems. Ensuring zero downtime for industrial utilities.',
    icon: '🏗️',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1470'
  },
  {
    id: 'staffing',
    title: 'Staffing Solutions',
    description: 'Specialized technical recruitment and workforce management. Providing skilled engineers and certified technicians for short-term and long-term projects.',
    icon: '👥',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1470'
  },
  {
    id: 'payroll',
    title: 'Payroll Management Services',
    description: 'Streamline your payroll operations with accuracy, compliance, and complete peace of mind. We manage every aspect of payroll so you can focus on growing your business.',
    icon: '📊',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1470'
  }
];

export const STATS: Stat[] = [
  { label: 'Successful Projects', value: '500', suffix: '+' },
  { label: 'Happy Clients', value: '120', suffix: '+' },
  { label: 'Expert Staff', value: '450', suffix: '+' },
  { label: 'Offices Pan India', value: '12', suffix: '' }
];

export const PARTNER_LOGOS = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/ABB_logo.svg/2560px-ABB_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Siemens-logo.svg/2560px-Siemens-logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Schneider_Electric_2007.svg/2560px-Schneider_Electric_2007.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Havells_logo.svg/1200px-Havells_logo.svg.png"
];
