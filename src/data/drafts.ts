import type { DraftSection } from '../lib/types';

export const draftSections: DraftSection[] = [
  {
    id: 'ds-0142-staffing',
    rfpId: 'rfp-2026-0142',
    name: 'Staffing Plan (L.3.1)',
    status: 'drafted',
    content:
      'BidPilot Cleaning Services proposes 24 FTEs across two shifts to cover the Sam Nunn Atlanta Federal Center, exceeding the 22-FTE minimum in Section L.3.1. Day shift (0600–1400) carries 8 FTEs for lobby, restroom, and high-traffic area servicing; night shift (2200–0600) carries 16 FTEs for full-building cleaning, floor care, and trash removal. A named on-site supervisor, J. Alvarez (7 years federal facility experience), is available 24/7 via on-call rotation with a cross-trained backup supervisor. Shift overlap of 30 minutes ensures continuity of coverage.',
    citations: [
      { proposalId: 'pp-2024-gsa-courthouse', sectionId: 's1', excerpt: 'We propose 24 FTEs across two shifts, with a named on-site supervisor (J. Alvarez) holding 7 years of federal facility experience...' },
      { proposalId: 'pp-2022-va-university', sectionId: 's11', excerpt: '18 FTEs for 6 buildings; supervisor with 6 years higher-ed custodial experience...' },
    ],
    wordCount: 118,
    lastEdited: '2026-11-02',
  },
  {
    id: 'ds-0142-pastperf',
    rfpId: 'rfp-2026-0142',
    name: 'Past Performance (L.3.2)',
    status: 'in-review',
    content:
      'We submit three references from contracts of comparable size and scope: (1) GSA Region 4, Richard B. Russell Federal Building, $980K/yr, 2019–2024, CPARS rating "Excellent"; (2) VA Medical Center, Augusta, GA, $740K/yr, 2020–2023; (3) CDC Roybal Campus, Atlanta, GA, $1.05M/yr, 2021–2024. All three contracts involved nightly cleaning of federal facilities over 1M sq ft with green-cleaning requirements.',
    citations: [
      { proposalId: 'pp-2024-gsa-courthouse', sectionId: 's2', excerpt: 'Three references: GSA Region 4 (2019–2024, $1.0M/yr, "excellent" CPARS), VA Medical Center (2020–2023), and CDC Roybal Campus (2021–2024).' },
    ],
    wordCount: 96,
    lastEdited: '2026-11-03',
  },
  {
    id: 'ds-0142-greenclean',
    rfpId: 'rfp-2026-0142',
    name: 'Green Cleaning Approach (L.3.3)',
    status: 'approved',
    content:
      'All cleaning products used on this contract are EPA Safer Choice or Green Seal certified. Dilution-control dispensers are installed at each janitorial closet, reducing chemical waste by an estimated 30% and ensuring consistent product concentration. Microfiber cloths and mop heads are laundered on-site to extend service life and reduce landfill waste.',
    citations: [
      { proposalId: 'pp-2024-gsa-courthouse', sectionId: 's4', excerpt: 'All products are EPA Safer Choice or Green Seal certified; dilution control systems at each janitorial closet reduce chemical waste by 30%.' },
    ],
    wordCount: 62,
    lastEdited: '2026-10-30',
  },
  {
    id: 'ds-0142-qc',
    rfpId: 'rfp-2026-0142',
    name: 'Quality Control Plan (L.7)',
    status: 'not-started',
    content: '',
    citations: [],
    wordCount: 0,
    lastEdited: '2026-10-28',
  },
  {
    id: 'ds-0142-pricing',
    rfpId: 'rfp-2026-0142',
    name: 'Pricing (L.6)',
    status: 'not-started',
    content: '',
    citations: [],
    wordCount: 0,
    lastEdited: '2026-10-28',
  },
  {
    id: 'ds-0089-snow',
    rfpId: 'rfp-2026-0089',
    name: 'Snow Response Plan (3.2)',
    status: 'drafted',
    content:
      'Our snow and ice removal program guarantees a 4-hour response from dispatch call for any event exceeding 1 inch of accumulation. A dedicated on-call crew of 8 operators is scheduled November through March, supported by GPS-tracked plows and a salt spreader with route optimization software. Dispatch logs are provided to the City within 24 hours of each event.',
    citations: [
      { proposalId: 'pp-2023-raleigh-parks', sectionId: 's6', excerpt: '4-hour response guarantee from dispatch call; dedicated snow crew on-call Nov–Mar; GPS-tracked plows with route optimization.' },
    ],
    wordCount: 74,
    lastEdited: '2026-11-05',
  },
  {
    id: 'ds-0089-equip',
    rfpId: 'rfp-2026-0089',
    name: 'Equipment Schedule (3.1)',
    status: 'approved',
    content:
      'All equipment is owned, not leased: 6 commercial zero-turn mowers, 4 string trimmers, 2 snow plows, 1 salt spreader, 2 dump trucks, and 1 irrigation diagnostic kit. Equipment is under 5 years old with maintenance logs available on request. Backup equipment is staged at our Raleigh yard for same-day swap.',
    citations: [
      { proposalId: 'pp-2023-raleigh-parks', sectionId: 's5', excerpt: 'Owned fleet: 6 commercial mowers, 4 string trimmers, 2 snow plows, 1 salt spreader, 2 dump trucks. All equipment under 5 years old with maintenance logs.' },
    ],
    wordCount: 68,
    lastEdited: '2026-11-04',
  },
  {
    id: 'ds-0211-noc',
    rfpId: 'rfp-2026-0211',
    name: 'NOC/SOC Coverage (C.2.1)',
    status: 'not-started',
    content: '',
    citations: [],
    wordCount: 0,
    lastEdited: '2026-10-30',
  },
  {
    id: 'ds-0211-transition',
    rfpId: 'rfp-2026-0211',
    name: 'Transition Plan (C.4)',
    status: 'drafted',
    content:
      'Our 30-day transition follows a phased approach: discovery and asset inventory in week 1, shadowing of incumbent staff in weeks 2–3, parallel run with rollback plan in week 4, and full cutover with a 10-day stabilization window. A named transition manager (R. Patel) owns the schedule and reports weekly to the DGS buyer.',
    citations: [
      { proposalId: 'pp-2024-county-it', sectionId: 's9', excerpt: '30-day phased handover: discovery week 1, shadowing weeks 2–3, parallel run week 4, cutover with rollback plan.' },
    ],
    wordCount: 72,
    lastEdited: '2026-11-06',
  },
];