import type { PastProposal } from '../lib/types';

export const pastProposals: PastProposal[] = [
  {
    id: 'pp-2024-gsa-courthouse',
    title: 'Janitorial Services — Richard B. Russell Federal Building',
    agency: 'GSA Region 4',
    submittedDate: '2024-08-12',
    outcome: 'won',
    value: '$980K/yr',
    tags: ['janitorial', 'federal', 'nightly cleaning', 'green products'],
    sections: [
      { id: 's1', name: 'Staffing Plan', excerpt: 'We propose 24 FTEs across two shifts, with a named on-site supervisor (J. Alvarez) holding 7 years of federal facility experience and a backup supervisor cross-trained on all floors.' },
      { id: 's2', name: 'Past Performance', excerpt: 'Three references: GSA Region 4 (2019–2024, $1.0M/yr, "excellent" CPARS), VA Medical Center (2020–2023), and CDC Roybal Campus (2021–2024).' },
      { id: 's3', name: 'Quality Control Plan', excerpt: 'Daily inspection checklist signed by supervisor; monthly scorecard to contracting officer; escalation within 4 hours for any deficiency.' },
      { id: 's4', name: 'Green Cleaning', excerpt: 'All products are EPA Safer Choice or Green Seal certified; dilution control systems at each janitorial closet reduce chemical waste by 30%.' },
    ],
  },
  {
    id: 'pp-2023-raleigh-parks',
    title: 'Grounds Maintenance — City of Raleigh Park System',
    agency: 'City of Raleigh, NC',
    submittedDate: '2023-04-30',
    outcome: 'won',
    value: '$410K/yr',
    tags: ['landscaping', 'municipal', 'snow removal', 'equipment'],
    sections: [
      { id: 's5', name: 'Equipment Schedule', excerpt: 'Owned fleet: 6 commercial mowers, 4 string trimmers, 2 snow plows, 1 salt spreader, 2 dump trucks. All equipment under 5 years old with maintenance logs.' },
      { id: 's6', name: 'Snow Response Plan', excerpt: '4-hour response guarantee from dispatch call; dedicated snow crew on-call Nov–Mar; GPS-tracked plows with route optimization.' },
      { id: 's7', name: 'Safety Plan', excerpt: 'Lockout/tagout procedure for all powered equipment; SDS binder on every truck; monthly safety toolbox talks.' },
    ],
  },
  {
    id: 'pp-2024-county-it',
    title: 'Managed IT Support — Forsyth County',
    agency: 'Forsyth County, NC',
    submittedDate: '2024-02-15',
    outcome: 'lost',
    value: '$1.6M/yr',
    tags: ['IT services', 'help desk', 'SOC 2', 'county'],
    sections: [
      { id: 's8', name: 'NOC/SOC Coverage', excerpt: '24/7 NOC with Tier-1/Tier-2/Tier-3 escalation; SOC 2 Type II in progress (expected Q3 2024). Named SDM: R. Patel.' },
      { id: 's9', name: 'Transition Plan', excerpt: '30-day phased handover: discovery week 1, shadowing weeks 2–3, parallel run week 4, cutover with rollback plan.' },
      { id: 's10', name: 'Past Performance', excerpt: 'Two references: City of Greensboro (2021–2024, $900K/yr) and Davidson County Schools (2022–2024). Lost to incumbent with longer county tenure.' },
    ],
  },
  {
    id: 'pp-2022-va-university',
    title: 'Custodial Services — Virginia State University',
    agency: 'Commonwealth of Virginia (via university)',
    submittedDate: '2022-11-08',
    outcome: 'won',
    value: '$620K/yr',
    tags: ['janitorial', 'state', 'education', 'green products'],
    sections: [
      { id: 's11', name: 'Staffing Plan', excerpt: '18 FTEs for 6 buildings; supervisor with 6 years higher-ed custodial experience; student-worker pipeline for surge coverage.' },
      { id: 's12', name: 'Quality Control', excerpt: 'APPRAISE inspection scores tracked weekly; corrective action within 24 hours; quarterly review with facilities director.' },
    ],
  },
];