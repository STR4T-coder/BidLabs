import type { Agency } from '../lib/types';

export const agencies: Agency[] = [
  {
    id: 'gsa-region-4',
    name: 'U.S. General Services Administration, Region 4',
    level: 'federal',
    location: 'Atlanta, GA',
    contact: 'Contracting Officer: D. Whitfield, d.whitfield@gsa.gov',
  },
  {
    id: 'city-raleigh',
    name: 'City of Raleigh, NC — Parks, Recreation and Cultural Resources',
    level: 'local',
    location: 'Raleigh, NC',
    contact: 'Purchasing Agent: M. Okonkwo, m.okonkwo@raleighnc.gov',
  },
  {
    id: 'va-dgs',
    name: 'Commonwealth of Virginia — Department of General Services',
    level: 'state',
    location: 'Richmond, VA',
    contact: 'Buyer: T. Brennan, t.brennan@dgs.virginia.gov',
  },
];