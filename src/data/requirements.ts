import type { Requirement } from '../lib/types';

export const requirements: Requirement[] = [
  // RFP 0142 janitorial
  { id: 'r-0142-1', rfpId: 'rfp-2026-0142', section: 'L.3.1', text: 'Submit a staffing plan identifying a minimum of 22 FTEs, including 1 on-site supervisor available 24/7.', type: 'mandatory', owner: 'tm-1', status: 'complete', dueDate: '2026-11-20' },
  { id: 'r-0142-2', rfpId: 'rfp-2026-0142', section: 'L.3.2', text: 'Provide 3 past performance references from contracts of similar size ($1M+) within the last 5 years.', type: 'past-performance', owner: 'tm-2', status: 'in-progress', dueDate: '2026-11-22' },
  { id: 'r-0142-3', rfpId: 'rfp-2026-0142', section: 'L.3.3', text: 'Demonstrate use of EPA Safer Choice or Green Seal certified cleaning products.', type: 'technical', owner: 'tm-3', status: 'complete', dueDate: '2026-11-18' },
  { id: 'r-0142-4', rfpId: 'rfp-2026-0142', section: 'L.4', text: 'Maintain $2M general liability and $1M workers compensation insurance; provide COI.', type: 'administrative', owner: 'tm-4', status: 'complete', dueDate: '2026-11-15' },
  { id: 'r-0142-5', rfpId: 'rfp-2026-0142', section: 'L.5', text: 'Name a proposed on-site supervisor with 5+ years federal facility experience and resume.', type: 'technical', owner: 'tm-1', status: 'in-progress', dueDate: '2026-11-24' },
  { id: 'r-0142-6', rfpId: 'rfp-2026-0142', section: 'L.6', text: 'Submit pricing on the provided SF-1449 schedule, all line items, no alternates.', type: 'mandatory', owner: 'tm-4', status: 'not-started', dueDate: '2026-11-26' },
  { id: 'r-0142-7', rfpId: 'rfp-2026-0142', section: 'L.7', text: 'Provide a quality control plan with inspection checklist and escalation path.', type: 'technical', owner: 'tm-2', status: 'not-started', dueDate: '2026-11-25' },
  // RFP 0089 landscaping
  { id: 'r-0089-1', rfpId: 'rfp-2026-0089', section: '3.1', text: 'Own or lease all mowing, trimming, and snow-removal equipment; list on Equipment Schedule.', type: 'mandatory', owner: 'tm-3', status: 'complete', dueDate: '2026-11-08' },
  { id: 'r-0089-2', rfpId: 'rfp-2026-0089', section: '3.2', text: 'Guarantee 4-hour response time for snow/ice events; describe dispatch plan.', type: 'technical', owner: 'tm-1', status: 'complete', dueDate: '2026-11-09' },
  { id: 'r-0089-3', rfpId: 'rfp-2026-0089', section: '3.3', text: 'Provide 2 references from municipal grounds contracts of $300K+ in the last 3 years.', type: 'past-performance', owner: 'tm-2', status: 'complete', dueDate: '2026-11-07' },
  { id: 'r-0089-4', rfpId: 'rfp-2026-0089', section: '4.1', text: 'Submit unit pricing per acre and per event for snow removal.', type: 'mandatory', owner: 'tm-4', status: 'in-progress', dueDate: '2026-11-11' },
  { id: 'r-0089-5', rfpId: 'rfp-2026-0089', section: '5.2', text: 'Provide safety plan including equipment lockout/tagout and chemical handling.', type: 'technical', owner: 'tm-3', status: 'not-started', dueDate: '2026-11-12' },
  // RFP 0211 IT
  { id: 'r-0211-1', rfpId: 'rfp-2026-0211', section: 'C.2.1', text: 'Provide 24/7 NOC and SOC with named Tier-1/Tier-2/Tier-3 support levels.', type: 'technical', owner: 'tm-1', status: 'not-started', dueDate: '2026-11-30' },
  { id: 'r-0211-2', rfpId: 'rfp-2026-0211', section: 'C.2.2', text: 'Hold current SOC 2 Type II certification; provide auditor letter.', type: 'administrative', owner: 'tm-4', status: 'not-started', dueDate: '2026-11-25' },
  { id: 'r-0211-3', rfpId: 'rfp-2026-0211', section: 'C.3', text: 'Name key personnel (Service Delivery Manager, Security Lead) with resumes.', type: 'mandatory', owner: 'tm-2', status: 'not-started', dueDate: '2026-12-01' },
  { id: 'r-0211-4', rfpId: 'rfp-2026-0211', section: 'C.4', text: 'Provide transition plan for 30-day handover from incumbent.', type: 'technical', owner: 'tm-3', status: 'not-started', dueDate: '2026-12-02' },
  { id: 'r-0211-5', rfpId: 'rfp-2026-0211', section: 'L.2', text: 'Submit 3 past performance references from state/local IT contracts $1.5M+.', type: 'past-performance', owner: 'tm-2', status: 'not-started', dueDate: '2026-12-03' },
];