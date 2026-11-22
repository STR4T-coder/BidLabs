import type { ServiceOffering } from '../lib/types';

export const services: ServiceOffering[] = [
  {
    id: 'svc-setup',
    name: 'Done-with-you setup',
    description:
      'We load your past proposals, company profile, insurance, and certifications into BidPilot, then walk your team through the first live RFP together.',
    deliverables: [
      'Import of up to 10 past proposals and resumes',
      'Company capability statement template',
      'Compliance calendar for active bids',
      '90-minute kickoff and hands-on training',
    ],
    bestFor: 'Contractors new to federal or state bidding',
  },
  {
    id: 'svc-training',
    name: 'Proposal team training',
    description:
      'Half-day workshop for estimators, writers, and reviewers on requirement extraction, compliance tracking, and review workflow.',
    deliverables: [
      'Live walkthrough of a real RFP',
      'Role-based checklists for writers and reviewers',
      'Recorded session for new hires',
    ],
    bestFor: 'Teams of 3–10 people',
  },
  {
    id: 'svc-licensing',
    name: 'Institutional licensing',
    description:
      'Multi-seat licenses for consulting firms, PTACs, and small-business development centers supporting multiple contractor clients.',
    deliverables: [
      'Unlimited client workspaces',
      'Branded proposal exports',
      'Priority support and quarterly roadmap input',
      'Volume pricing for 10+ seats',
    ],
    bestFor: 'Consultants, PTACs, and SBDCs',
  },
];