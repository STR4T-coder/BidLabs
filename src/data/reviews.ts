import type { ReviewComment } from '../lib/types';

export const reviews: ReviewComment[] = [
  {
    id: 'rev-1',
    sectionId: 'ds-0142-staffing',
    reviewerId: 'tm-4',
    status: 'approved',
    comment: 'Staffing counts and shift overlap look solid. Supervisor backup plan is clear. Approved.',
    createdAt: '2026-11-03',
  },
  {
    id: 'rev-2',
    sectionId: 'ds-0142-pastperf',
    reviewerId: 'tm-3',
    status: 'changes-requested',
    comment: 'Add the CDC contract value and confirm CPARS rating for VA Medical Center before submission.',
    createdAt: '2026-11-04',
  },
  {
    id: 'rev-3',
    sectionId: 'ds-0142-greenclean',
    reviewerId: 'tm-1',
    status: 'approved',
    comment: 'Meets L.3.3. Good use of quantified waste reduction.',
    createdAt: '2026-10-31',
  },
  {
    id: 'rev-4',
    sectionId: 'ds-0142-staffing',
    reviewerId: 'tm-2',
    status: 'pending',
    comment: 'Pending review of supervisor resume attachment.',
    createdAt: '2026-11-05',
  },
];