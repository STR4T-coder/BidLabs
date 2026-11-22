export type AgencyLevel = 'federal' | 'state' | 'local';

export interface Agency {
  id: string;
  name: string;
  level: AgencyLevel;
  location: string;
  contact?: string;
}

export type RfpStatus = 'open' | 'drafting' | 'in-review' | 'submitted' | 'awarded' | 'lost';

export interface RfpDocument {
  id: string;
  name: string;
  pages: number;
  uploadedAt: string;
}

export interface Rfp {
  id: string;
  title: string;
  agencyId: string;
  postedDate: string;
  dueDate: string;
  valueRange: string;
  contractType: string;
  naics?: string;
  description: string;
  status: RfpStatus;
  documents: RfpDocument[];
}

export type RequirementType = 'mandatory' | 'technical' | 'administrative' | 'past-performance';

export interface Requirement {
  id: string;
  rfpId: string;
  section: string;
  text: string;
  type: RequirementType;
  owner: string;
  status: 'not-started' | 'in-progress' | 'complete' | 'blocked';
  dueDate?: string;
  notes?: string;
}

export interface PastProposalSection {
  id: string;
  name: string;
  excerpt: string;
}

export interface PastProposal {
  id: string;
  title: string;
  agency: string;
  submittedDate: string;
  outcome: 'won' | 'lost' | 'pending';
  value: string;
  tags: string[];
  sections: PastProposalSection[];
}

export interface Citation {
  proposalId: string;
  sectionId: string;
  excerpt: string;
}

export interface DraftSection {
  id: string;
  rfpId: string;
  name: string;
  status: 'not-started' | 'drafted' | 'in-review' | 'approved';
  content: string;
  citations: Citation[];
  wordCount: number;
  lastEdited: string;
}

export type ReviewStatus = 'pending' | 'approved' | 'changes-requested';

export interface ReviewComment {
  id: string;
  sectionId: string;
  reviewerId: string;
  status: ReviewStatus;
  comment: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  initials: string;
}

export interface ServiceOffering {
  id: string;
  name: string;
  description: string;
  deliverables: string[];
  bestFor: string;
}