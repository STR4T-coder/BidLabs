import type { Requirement, Citation } from './types';
import { pastProposals } from '../data/proposals';
import { requirements as allRequirements } from '../data/requirements';

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function simulateExtraction(rfpId: string): Promise<Requirement[]> {
  await delay(1400);
  return allRequirements.filter((r) => r.rfpId === rfpId);
}

export async function simulateDraft(sectionName: string, _rfpId: string): Promise<{ content: string; citations: Citation[] }> {
  await delay(1600);
  const relevant = pastProposals.filter((p) => p.tags.some((t) => ['janitorial', 'federal'].includes(t)));
  const proposal = relevant[0] ?? pastProposals[0];
  const section = proposal.sections[0];
  const content = `Drafted response for ${sectionName}: ${section.excerpt} This draft adapts language from prior winning bids and should be reviewed for contract-specific details such as staffing counts, named personnel, and pricing before submission.`;
  const citations: Citation[] = [
    { proposalId: proposal.id, sectionId: section.id, excerpt: section.excerpt },
  ];
  return { content, citations };
}

export function findProposal(id: string) {
  return pastProposals.find((p) => p.id === id);
}