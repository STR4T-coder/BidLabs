import type { Rfp } from '../lib/types';

export const rfps: Rfp[] = [
  {
    id: 'rfp-2026-0142',
    title: 'Janitorial Services for the Sam Nunn Atlanta Federal Center',
    agencyId: 'gsa-region-4',
    postedDate: '2026-10-05',
    dueDate: '2026-11-30',
    valueRange: '$1.1M – $1.4M per year',
    contractType: 'Firm-fixed-price, 5 base years + 2 option years',
    naics: '561720',
    description:
      'Nightly cleaning, restroom servicing, floor care, and trash removal for a 1.2M sq ft federal complex. Requires 24/7 coverage, green cleaning products, and a dedicated on-site supervisor.',
    status: 'drafting',
    documents: [
      { id: 'd1', name: 'RFP-SNFC-2026-0142.pdf', pages: 184, uploadedAt: '2026-10-06' },
      { id: 'd2', name: 'Attachment-A-SOW.docx', pages: 42, uploadedAt: '2026-10-06' },
      { id: 'd3', name: 'Past-Performance-Questionnaire.xlsx', pages: 6, uploadedAt: '2026-10-07' },
    ],
  },
  {
    id: 'rfp-2026-0089',
    title: 'Grounds Maintenance and Snow Removal — City Parks System',
    agencyId: 'city-raleigh',
    postedDate: '2026-09-22',
    dueDate: '2026-11-14',
    valueRange: '$380K – $460K per year',
    contractType: 'Indefinite delivery, 3 base years + 2 option years',
    naics: '561730',
    description:
      'Mowing, trimming, mulching, irrigation repair, and snow/ice removal across 47 city parks and 12 municipal facilities. Requires own equipment and a 4-hour snow response time.',
    status: 'in-review',
    documents: [
      { id: 'd4', name: 'RFP-PRCR-2026-0089.pdf', pages: 96, uploadedAt: '2026-09-23' },
      { id: 'd5', name: 'Bid-Sheet-Attachment-B.xlsx', pages: 4, uploadedAt: '2026-09-23' },
    ],
  },
  {
    id: 'rfp-2026-0211',
    title: 'Managed IT Support Services for State Agencies',
    agencyId: 'va-dgs',
    postedDate: '2026-10-12',
    dueDate: '2026-12-08',
    valueRange: '$2.0M – $2.6M per year',
    contractType: 'Task order, 4 base years + 3 option years',
    naics: '541512',
    description:
      'Help desk, endpoint management, network monitoring, and cybersecurity support for 14 state agencies. Requires 24/7 NOC, SOC 2 Type II, and named key personnel.',
    status: 'open',
    documents: [
      { id: 'd6', name: 'RFP-DGS-IT-2026-0211.pdf', pages: 248, uploadedAt: '2026-10-13' },
      { id: 'd7', name: 'Security-Requirements-Appendix-C.pdf', pages: 38, uploadedAt: '2026-10-13' },
    ],
  },
];