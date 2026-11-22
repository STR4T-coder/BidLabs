import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard, FileText, ClipboardCheck, PenTool, Users,
  Upload, Sparkles, CheckCircle2,
} from 'lucide-react';
import { agencies, rfps, requirements, team, pastProposals, draftSections, reviews } from '../../data';
import { simulateExtraction, simulateDraft } from '../../lib/mockAi';
import type { Rfp, Requirement, DraftSection, ReviewComment } from '../../lib/types';
import { StatusPill, SectionTitle, Card, EmptyState } from './ui';
import { cn } from '../../lib/cn';

type Tab = 'dashboard' | 'intake' | 'compliance' | 'drafting' | 'review';

const tabs: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'intake', label: 'RFP Intake', icon: Upload },
  { id: 'compliance', label: 'Compliance', icon: ClipboardCheck },
  { id: 'drafting', label: 'Drafting', icon: PenTool },
  { id: 'review', label: 'Review', icon: Users },
];

export default function AppShell() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [selectedRfpId, setSelectedRfpId] = useState<string>(rfps[0].id);
  const [extracted, setExtracted] = useState<Record<string, Requirement[]>>({});
  const [extracting, setExtracting] = useState(false);
  const [drafts, setDrafts] = useState<DraftSection[]>(() => draftSections.map((d) => ({ ...d })));
  const [reviewList] = useState<ReviewComment[]>(() => reviews.map((r) => ({ ...r })));
  const [draftingId, setDraftingId] = useState<string | null>(null);
  const [selectedSectionId, setSelectedSectionId] = useState<string>(draftSections[0].id);

  const selectedRfp = useMemo(() => rfps.find((r) => r.id === selectedRfpId)!, [selectedRfpId]);
  const agency = useMemo(() => agencies.find((a) => a.id === selectedRfp.agencyId)!, [selectedRfp]);

  const rfpRequirements = useMemo(() => {
    const ex = extracted[selectedRfpId];
    if (ex) return ex;
    return requirements.filter((r) => r.rfpId === selectedRfpId);
  }, [extracted, selectedRfpId]);

  const rfpDrafts = useMemo(() => drafts.filter((d) => d.rfpId === selectedRfpId), [drafts, selectedRfpId]);

  async function runExtraction() {
    setExtracting(true);
    const res = await simulateExtraction(selectedRfpId);
    setExtracted((prev) => ({ ...prev, [selectedRfpId]: res }));
    setExtracting(false);
  }

  async function runDraft(sectionId: string) {
    const sec = drafts.find((d) => d.id === sectionId);
    if (!sec) return;
    setDraftingId(sectionId);
    const { content, citations } = await simulateDraft(sec.name, selectedRfpId);
    setDrafts((prev) =>
      prev.map((d) =>
        d.id === sectionId
          ? { ...d, content, citations, status: 'drafted', wordCount: content.split(/\s+/).length, lastEdited: new Date().toISOString().slice(0, 10) }
          : d
      )
    );
    setDraftingId(null);
  }

  const selectedSection = drafts.find((d) => d.id === selectedSectionId);

  return (
    <div className="flex min-h-[560px] flex-col rounded-xl border border-paper-200 bg-white shadow-lift overflow-hidden">
      {/* Top bar */}
      <div className="flex flex-col gap-2 border-b border-paper-200 bg-paper-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-semibold text-ink-800">BidPilot</span>
          <span className="text-xs font-medium text-slate-400">/ workspace</span>
        </div>
        <div className="flex items-center gap-2">
          <label className="shrink-0 text-xs font-medium text-slate-500">Active RFP</label>
          <select
            value={selectedRfpId}
            onChange={(e) => setSelectedRfpId(e.target.value)}
            className="input !w-full !py-1.5 text-xs sm:!w-auto"
          >
            {rfps.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title.length > 46 ? r.title.slice(0, 46) + '…' : r.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <nav className="hidden w-44 shrink-0 border-r border-paper-200 bg-paper-50 p-3 md:block">
          <ul className="space-y-1">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <li key={t.id}>
                  <button
                    onClick={() => setActiveTab(t.id)}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition',
                      activeTab === t.id
                        ? 'bg-ink-800 text-white'
                        : 'text-slate-600 hover:bg-paper-200'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {t.label}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 rounded-md border border-paper-200 bg-white p-3 text-xs text-slate-500">
            <div className="font-semibold text-ink-700">{team.length} teammates</div>
            <div className="mt-1">Last sync: today, 9:14 AM</div>
          </div>
        </nav>

        {/* Mobile tabs */}
        <div className="flex w-full gap-1 overflow-x-auto border-b border-paper-200 bg-paper-50 p-2 md:hidden">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={cn(
                'shrink-0 rounded-md px-3 py-1.5 text-xs font-medium',
                activeTab === t.id ? 'bg-ink-800 text-white' : 'text-slate-600'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-5">
          {activeTab === 'dashboard' && (
            <DashboardPanel rfp={selectedRfp} agency={agency} requirements={rfpRequirements} drafts={rfpDrafts} />
          )}
          {activeTab === 'intake' && (
            <IntakePanel
              rfp={selectedRfp}
              agency={agency}
              extracting={extracting}
              onExtract={runExtraction}
              extracted={!!extracted[selectedRfpId]}
              requirements={rfpRequirements}
            />
          )}
          {activeTab === 'compliance' && (
            <CompliancePanel requirements={rfpRequirements} team={team} />
          )}
          {activeTab === 'drafting' && (
            <DraftingPanel
              drafts={rfpDrafts}
              selectedId={selectedSectionId}
              onSelect={setSelectedSectionId}
              onDraft={runDraft}
              draftingId={draftingId}
              selectedSection={selectedSection}
            />
          )}
          {activeTab === 'review' && (
            <ReviewPanel sections={rfpDrafts} reviews={reviewList} team={team} />
          )}
        </main>
      </div>
    </div>
  );
}

/* ---------- Panels ---------- */

function DashboardPanel({ rfp, agency, requirements, drafts }: { rfp: Rfp; agency: { name: string; level: string }; requirements: Requirement[]; drafts: DraftSection[] }) {
  const done = requirements.filter((r) => r.status === 'complete').length;
  const pct = requirements.length ? Math.round((done / requirements.length) * 100) : 0;
  const daysLeft = Math.max(0, Math.ceil((new Date(rfp.dueDate).getTime() - Date.now()) / 86400000));
  return (
    <div className="space-y-5">
      <SectionTitle title="Bid overview" subtitle={`${rfp.title} — ${agency.name}`} />
      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="p-4">
          <div className="text-xs font-medium text-slate-500">Due date</div>
          <div className="mt-1 font-display text-lg font-semibold text-ink-800">{rfp.dueDate}</div>
          <div className="mt-1 text-xs text-slate-500">{daysLeft} days remaining</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs font-medium text-slate-500">Contract value</div>
          <div className="mt-1 font-display text-lg font-semibold text-ink-800">{rfp.valueRange}</div>
          <div className="mt-1 text-xs text-slate-500">{rfp.contractType}</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs font-medium text-slate-500">Compliance</div>
          <div className="mt-1 font-display text-lg font-semibold text-ink-800">{pct}%</div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-paper-200">
            <div className="h-1.5 rounded-full bg-forest-500" style={{ width: `${pct}%` }} />
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-xs font-medium text-slate-500">Draft sections</div>
          <div className="mt-1 font-display text-lg font-semibold text-ink-800">
            {drafts.filter((d) => d.status !== 'not-started').length}/{drafts.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {drafts.filter((d) => d.status === 'approved').length} approved
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-ink-800">Requirements by status</h3>
        </div>
        <div className="space-y-2">
          {requirements.map((r) => (
            <div key={r.id} className="flex items-start gap-3 border-b border-paper-100 pb-2 last:border-0">
              <StatusPill status={r.status} />
              <div className="flex-1">
                <div className="text-sm font-medium text-ink-800">{r.section} — {r.text}</div>
                <div className="mt-0.5 text-xs text-slate-500">
                  Owner: {team.find((t) => t.id === r.owner)?.name ?? r.owner} · Due {r.dueDate}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function IntakePanel({ rfp, agency, extracting, onExtract, extracted, requirements }: { rfp: Rfp; agency: { name: string }; extracting: boolean; onExtract: () => void; extracted: boolean; requirements: Requirement[] }) {
  return (
    <div className="space-y-5">
      <SectionTitle title="RFP document intake" subtitle="Upload the solicitation and attachments. BidPilot extracts requirements into a structured checklist." />
      <Card className="p-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-ink-100 text-ink-700">
            <FileText className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-ink-800">{rfp.title}</div>
            <div className="mt-0.5 text-sm text-slate-500">{agency.name}</div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {rfp.documents.map((d) => (
                <div key={d.id} className="flex items-center gap-2 rounded-md border border-paper-200 bg-paper-50 px-3 py-2 text-xs">
                  <FileText className="h-3.5 w-3.5 text-slate-400" />
                  <span className="truncate font-medium text-slate-700">{d.name}</span>
                  <span className="ml-auto text-slate-400">{d.pages}p</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center gap-3">
          <button onClick={onExtract} disabled={extracting} className="btn-brass disabled:opacity-60">
            {extracting ? (
              <>
                <Sparkles className="h-4 w-4 animate-pulse" /> Extracting requirements…
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Run AI extraction
              </>
            )}
          </button>
          {extracted && (
            <span className="text-sm text-forest-700 flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4" /> {requirements.length} requirements extracted
            </span>
          )}
        </div>
      </Card>

      {extracted && (
        <Card className="p-5">
          <h3 className="mb-3 font-semibold text-ink-800">Extracted requirements</h3>
          <div className="space-y-2">
            {requirements.map((r) => (
              <div key={r.id} className="flex items-start gap-3 rounded-md border border-paper-100 bg-paper-50 p-3">
                <span className="mt-0.5 rounded bg-ink-100 px-1.5 py-0.5 text-xs font-mono font-medium text-ink-700">{r.section}</span>
                <div className="flex-1">
                  <div className="text-sm text-slate-800">{r.text}</div>
                  <div className="mt-1 text-xs text-slate-500">
                    Type: {r.type} · Owner: {team.find((t) => t.id === r.owner)?.name ?? r.owner}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function CompliancePanel({ requirements, team }: { requirements: Requirement[]; team: typeof import('../../data/team').team }) {
  const [filter, setFilter] = React.useState<string>('all');
  const filtered = filter === 'all' ? requirements : requirements.filter((r) => r.status === filter);
  return (
    <div className="space-y-5">
      <SectionTitle title="Compliance checklist" subtitle="Every requirement from the solicitation, with owner and due date." />
      <div className="flex gap-2">
        {['all', 'not-started', 'in-progress', 'complete', 'blocked'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-md px-3 py-1.5 text-xs font-medium capitalize',
              filter === f ? 'bg-ink-800 text-white' : 'bg-white text-slate-600 border border-paper-200'
            )}
          >
            {f.replace(/-/g, ' ')}
          </button>
        ))}
      </div>
      <Card>
        <div className="divide-y divide-paper-100">
          {filtered.length === 0 && <EmptyState text="No requirements in this status." />}
          {filtered.map((r) => (
            <div key={r.id} className="flex items-start gap-3 p-4">
              <StatusPill status={r.status} />
              <div className="flex-1">
                <div className="text-sm font-medium text-ink-800">{r.section}</div>
                <div className="text-sm text-slate-700">{r.text}</div>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span>Type: {r.type}</span>
                  <span>Owner: {team.find((t) => t.id === r.owner)?.name ?? r.owner}</span>
                  {r.dueDate && <span>Due: {r.dueDate}</span>}
                </div>
                {r.notes && <div className="mt-1 text-xs italic text-slate-500">{r.notes}</div>}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function DraftingPanel({ drafts, selectedId, onSelect, onDraft, draftingId, selectedSection }: {
  drafts: DraftSection[];
  selectedId: string;
  onSelect: (id: string) => void;
  onDraft: (id: string) => void;
  draftingId: string | null;
  selectedSection?: DraftSection;
}) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <Card className="p-4 lg:col-span-1">
        <h3 className="mb-3 font-semibold text-ink-800">Sections</h3>
        <ul className="space-y-1">
          {drafts.map((d) => (
            <li key={d.id}>
              <button
                onClick={() => onSelect(d.id)}
                className={cn(
                  'flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition',
                  selectedId === d.id ? 'bg-ink-100 text-ink-800' : 'text-slate-600 hover:bg-paper-100'
                )}
              >
                <span className="truncate">{d.name}</span>
                <StatusPill status={d.status} />
              </button>
            </li>
          ))}
        </ul>
      </Card>
      <Card className="p-5 lg:col-span-2">
        {selectedSection ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-ink-800">{selectedSection.name}</h3>
              <button
                onClick={() => onDraft(selectedSection.id)}
                disabled={draftingId === selectedSection.id}
                className="btn-brass !py-1.5 !text-xs disabled:opacity-60"
              >
                {draftingId === selectedSection.id ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Drafting…
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" /> Generate draft
                  </>
                )}
              </button>
            </div>
            {selectedSection.content ? (
              <div className="rounded-md border border-paper-200 bg-paper-50 p-4 text-sm leading-relaxed text-slate-800 whitespace-pre-wrap">
                {selectedSection.content}
              </div>
            ) : (
              <EmptyState text="No draft yet. Click Generate draft to create one from your past proposals." />
            )}
            {selectedSection.citations.length > 0 && (
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Cited references</div>
                <div className="space-y-2">
                  {selectedSection.citations.map((c, i) => {
                    const prop = pastProposals.find((p) => p.id === c.proposalId);
                    const sec = prop?.sections.find((s) => s.id === c.sectionId);
                    return (
                      <div key={i} className="rounded-md border border-paper-200 bg-white p-3 text-xs">
                        <div className="font-semibold text-ink-700">
                          {prop?.title} <span className="text-slate-400">({prop?.agency}, {prop?.submittedDate})</span>
                        </div>
                        <div className="mt-1 italic text-slate-600">“{c.excerpt}”</div>
                        {sec && <div className="mt-1 text-slate-400">Section: {sec.name}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            <div className="text-xs text-slate-400">
              {selectedSection.wordCount} words · Last edited {selectedSection.lastEdited} · Status <StatusPill status={selectedSection.status} />
            </div>
          </div>
        ) : (
          <EmptyState text="Select a section to begin drafting." />
        )}
      </Card>
    </div>
  );
}

function ReviewPanel({ sections, reviews, team }: { sections: DraftSection[]; reviews: ReviewComment[]; team: typeof import('../../data/team').team }) {
  return (
    <div className="space-y-5">
      <SectionTitle title="Review and approval" subtitle="Section-level comments, approvals, and change requests." />
      <div className="space-y-3">
        {sections.map((s) => {
          const secReviews = reviews.filter((r) => r.sectionId === s.id);
          return (
            <Card key={s.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="font-semibold text-ink-800">{s.name}</div>
                <StatusPill status={s.status} />
              </div>
              {secReviews.length === 0 ? (
                <div className="mt-2 text-xs text-slate-400">No reviews yet.</div>
              ) : (
                <div className="mt-3 space-y-2">
                  {secReviews.map((r) => {
                    const reviewer = team.find((t) => t.id === r.reviewerId);
                    return (
                      <div key={r.id} className="rounded-md bg-paper-50 p-3 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-ink-700">{reviewer?.name ?? r.reviewerId}</span>
                          <StatusPill status={r.status} />
                          <span className="ml-auto text-slate-400">{r.createdAt}</span>
                        </div>
                        <div className="mt-1 text-slate-600">{r.comment}</div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}