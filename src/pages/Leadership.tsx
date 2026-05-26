import React, { useState } from 'react';
import { Modal } from '../components/UI/InteractiveWidgets';

interface TimelineUpdate {
  id: string;
  title: string;
  tag: 'Strategic' | 'Policy' | 'M&A' | 'Financial';
  date: string;
  author: string;
  role: string;
  avatarInitials: string;
  content: string;
  summary: string;
}

const Leadership: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'Strategic' | 'Policy' | 'M&A' | 'Financial'>('ALL');
  const [selectedUpdate, setSelectedUpdate] = useState<TimelineUpdate | null>(null);

  const outcomes = {
    decisions: [
      { title: '"Project Zenith" Approval', desc: 'Approved resources and launch timelines for Zenith, targeting inter-departmental automation.' },
      { title: 'Global Vendor Consolidations', desc: 'Consolidated IT operations vendor list to reduce compliance risks by 12%.' },
      { title: 'Hybrid Workspace Extension', desc: 'Extended local flexible working arrangements through the end of 2026.' }
    ],
    initiatives: [
      { title: 'Data Sovereignty Compliance', desc: 'Auditing European databases to align with updated regional storage policies.' },
      { title: 'AI Ethics Advisory Council', desc: 'Forming an internal review board for user-facing algorithmic workflows.' },
      { title: 'Green Energy Offsets', desc: 'Pulse operations committing to offset 100% of carbon emissions from regional data hubs.' }
    ],
    actions: [
      { title: 'Finalize Partner Tiers', owner: 'Sales Committee', date: 'June 5' },
      { title: 'Submit Security ISO Audit', owner: 'Aisha Mahfouz', date: 'June 12' },
      { title: 'Townhall Deck Signoff', owner: 'Communications', date: 'June 18' }
    ]
  };

  const departments = [
    {
      title: 'Core Engine 2.4 Update',
      dept: 'Engineering',
      summary: 'The 2.4 release successfully reduced API latency by 15% across global endpoints, improving sync rates for offshore developer teams.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZBmT5MIoPmpYf5mKjEbf2-R_ITs_EOlQztiGYRMOneOgBerZb9DeVN93OfejkvKODDPLTc6MJMTSIZEdIhYJqYnPx1y3BdCOV-zMuhRU1RVW15C4Lfw8XjmHVPKesMvvjlzhoDGS6koDeusq39qYzAg7Z4gDeYiHkbpgn9tZkrSsUOt-3QykFmvUmLtPUlLg8yHEU1mFhKppgN3-EJqdeepoPS9EAwyMIRBor4MCScd5ICVai4tK7fns1HB63bJphuD35qr0hHM-Y'
    },
    {
      title: 'Record-Breaking October',
      dept: 'Sales & Expansion',
      summary: 'Surpassed monthly targets by 22% with the onboarding of 5 Tier-1 enterprises, boosting pipeline projections for the rest of the year.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwAraekQ3YjG6IhMAXkX1jI0ME_W1h4RyA2bBrAuQsjYp3ddJHzESa9wqnmDqpcb97L1qVKWnd5E26FjQP62PhOQtJ67c5b12wlBnJuVkOq6P-cXiIDiATUmLj7JbwufbY9thlnrWmRwniv_0NZqWDSANQiMAwHD-O3Jg-Mz6jrr5ND_DqBOqwwGvdiRfru3pgeoCR-idUxjyNs6VvB1OkUrEYziGRPtpfj8-Cvb9k83HT9hLheFuUrZUaj6lyfOhlSWkEONBS-Waw'
    }
  ];

  const timelineUpdates: TimelineUpdate[] = [
    {
      id: 'l-upd-1',
      title: 'Pulse x GlobalData: Empowering Data-Driven Strategy',
      tag: 'Strategic',
      date: 'May 24, 2026',
      author: 'Sarah Jenkins',
      role: 'CEO',
      avatarInitials: 'SJ',
      summary: 'Our new strategic partnership with GlobalData will integrate premium market insights directly into the Pulse platform...',
      content: 'Our new strategic partnership with GlobalData will integrate premium market insights directly into the Pulse platform for all executive-level users starting next month. This will enable teams to access competitive analyses, market forecasts, and raw industry metrics inside the Knowledge Hub, making our strategic planning faster and more data-driven than ever.'
    },
    {
      id: 'l-upd-2',
      title: 'Updated Internal Communications Policy',
      tag: 'Policy',
      date: 'May 20, 2026',
      author: 'Rohan Verma',
      role: 'HR Operations',
      avatarInitials: 'RV',
      summary: 'To improve work-life balance, we are implementing "Quiet Fridays" where no internal meetings should be scheduled after 2:00 PM...',
      content: 'To improve work-life balance and allow uninterrupted focus hours, we are implementing "Quiet Fridays" across all divisions. No internal cross-team meetings should be scheduled after 2:00 PM local time. Focus on wrapping up tasks, self-paced training, or planning the upcoming week.'
    },
    {
      id: 'l-upd-3',
      title: 'Pulse Finalizes Acquisition of NexaLink Systems',
      tag: 'M&A',
      date: 'May 15, 2026',
      author: 'Sarah Jenkins',
      role: 'CEO',
      avatarInitials: 'SJ',
      summary: 'We are thrilled to welcome the NexaLink team to the Pulse family. This acquisition bolsters our connectivity infrastructure...',
      content: 'We are thrilled to welcome the NexaLink team to the Pulse family. This acquisition bolsters our connectivity infrastructure and expands our engineering capabilities. NexaLink specializes in advanced remote-synchronization APIs, which will be integrated directly into our core product line over the coming quarters.'
    },
    {
      id: 'l-upd-4',
      title: 'Fiscal Q2 Financial Review & Dividend Announcement',
      tag: 'Financial',
      date: 'May 10, 2026',
      author: 'Sarah Jenkins',
      role: 'CEO',
      avatarInitials: 'SJ',
      summary: 'A summary of our Q2 performance showing strong double-digit growth and dividend allocations for shareholding employees...',
      content: 'A summary of our Fiscal Q2 performance shows strong double-digit growth (16.4% YoY) driven by enterprise cloud integrations. Dividend allocations for employee stockholders have been approved and will process in the upcoming payroll cycle. Detailed reports are available in the Knowledge Hub.'
    }
  ];

  // Filtering logic
  const filteredUpdates = timelineUpdates.filter((upd) => {
    const matchesSearch =
      upd.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      upd.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      upd.author.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = activeFilter === 'ALL' || upd.tag === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 animate-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-white text-xl">campaign</span>
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Leadership & Updates 📣</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">Executive strategy, departmental milestones, and official communications.</p>
          </div>
        </div>
      </div>

      {/* CEO Column Feature: CEO Address */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden p-6 md:p-10 transition-colors duration-200">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter items-center">
          <div className="lg:col-span-1 flex justify-center">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx4xAxdIC2hScNKz0NYI501TOD4v7_ME5u1HCoZq5u_4WwMWCCCDMrMrp2keEC1jBDqvI36iVqmH8xq_9XfqbzDR5Wg4Fpa0myLpqR7rOgP0UKDZaW_u5-Q8d3hIrwuBcNG0ZSvCFf2fBW_u4hlYYQa3uLS4OaBWATbPNbW5ua41QQnfED0rUh4I8QDb3v9m19_TmJG1KSLdlF_uLCLkhvQt3Vp9wsikuCDM0gX25pXkCc0J6NgVuqgCbY15sLFA906qMkUkihv4zM"
              alt="Sarah Jenkins CEO"
              className="w-full max-w-[280px] h-auto object-cover rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm"
            />
          </div>
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping"></span>
              <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 tracking-wider">MONTHLY CEO ADDRESS</span>
            </div>
            <h2 className="text-xl font-black text-gray-900 dark:text-white">
              Navigating Our Growth
            </h2>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-3">
              <p className="italic font-medium text-indigo-950 dark:text-indigo-200 text-base">
                "As we close out a transformative quarter, I want to reflect on the incredible momentum we've built."
              </p>
              <p>
                Our recent expansion into new markets wasn't just a geographical success; it was a testament to our
                ability to scale our engineering, product, and sales clusters simultaneously. Looking ahead, our focus
                remains on "Sustainable Innovation." We aren't just shipping products; we are redefining the standards
                of our industry.
              </p>
              <p>
                Thank you for your tireless efforts. Together, we are creating something truly extraordinary.
              </p>
            </div>
            <div className="pt-2">
              <p className="font-bold text-gray-800 dark:text-gray-200 text-sm">Sarah Jenkins</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Chief Executive Officer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Outcomes & Highlights split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Left 2 Columns: Outcomes Accordion cards */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6 transition-colors duration-200">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-800">
            <span className="material-symbols-outlined text-indigo-500 text-2xl">meeting_room</span>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Monthly Meeting Outcomes
            </h3>
          </div>

          <div className="space-y-6">
            {/* Key Decisions */}
            <div>
              <h4 className="text-[10px] font-black text-gray-400 dark:text-gray-500 mb-3 flex items-center gap-1.5 uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm text-indigo-500">gavel</span> Key Decisions
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {outcomes.decisions.map((dec, idx) => (
                  <div key={idx} className="bg-gray-50 dark:bg-gray-800/60 p-4 rounded-xl border border-gray-150 dark:border-gray-800">
                    <p className="font-bold text-sm text-gray-900 dark:text-white mb-1">{dec.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{dec.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strategic Initiatives */}
            <div>
              <h4 className="text-[10px] font-black text-gray-400 dark:text-gray-500 mb-3 flex items-center gap-1.5 uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm text-indigo-500">explore</span> Strategic Initiatives
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {outcomes.initiatives.map((init, idx) => (
                  <div key={idx} className="bg-gray-50 dark:bg-gray-800/60 p-4 rounded-xl border border-gray-150 dark:border-gray-800 border-t-2 border-indigo-500">
                    <p className="font-bold text-sm text-gray-900 dark:text-white mb-1">{init.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{init.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Items */}
            <div>
              <h4 className="text-[10px] font-black text-gray-400 dark:text-gray-500 mb-3 flex items-center gap-1.5 uppercase tracking-widest">
                <span className="material-symbols-outlined text-sm text-indigo-500">checklist</span> Action Items
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 font-bold">
                      <th className="py-2">Task</th>
                      <th className="py-2">Owner</th>
                      <th className="py-2">Target Date</th>
                      <th className="py-2 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs text-gray-700 dark:text-gray-300">
                    {outcomes.actions.map((act, idx) => (
                      <tr key={idx} className="border-b border-gray-150 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                        <td className="py-3 font-semibold">{act.title}</td>
                        <td className="py-3">{act.owner}</td>
                        <td className="py-3">{act.date}</td>
                        <td className="py-3 text-right">
                          <span className="bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-2.5 py-0.5 rounded-full font-bold border border-amber-100 dark:border-amber-900/40">Pending</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Department Highlights */}
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm space-y-6 transition-colors duration-200">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-200 dark:border-gray-800">
            <span className="material-symbols-outlined text-indigo-500 text-2xl">insights</span>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Department Highlights
            </h3>
          </div>
          <div className="space-y-6">
            {departments.map((dept, idx) => (
              <div key={idx} className="space-y-3">
                <img
                  src={dept.image}
                  alt={dept.title}
                  className="rounded-xl w-full h-32 object-cover border border-gray-150 dark:border-gray-800"
                />
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-indigo-600 dark:text-indigo-300 uppercase bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded border border-indigo-150 dark:border-indigo-900/40">
                    {dept.dept}
                  </span>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-1.5">
                    {dept.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed line-clamp-3">
                    {dept.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Company Updates Feed */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-200 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-500 text-2xl">feed</span>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">
              Company Updates Feed
            </h3>
          </div>
          {/* Search bar inside feed */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search strategy updates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 text-sm text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-indigo-500 w-full sm:w-60 outline-none"
            />
            {/* Filter buttons */}
            <div className="flex gap-1 overflow-x-auto shrink-0">
              {(['ALL', 'Strategic', 'Policy', 'M&A', 'Financial'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeFilter === filter
                      ? 'bg-indigo-650 hover:bg-indigo-600 text-white'
                      : 'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline View list of items */}
        {filteredUpdates.length === 0 ? (
          <div className="py-12 text-center text-gray-400 dark:text-gray-500">
            <span className="material-symbols-outlined text-4xl opacity-50 mb-2">find_in_page</span>
            <p className="text-sm font-bold">No strategy updates matched your criteria.</p>
          </div>
        ) : (
          <div className="relative border-l-2 border-gray-250 dark:border-gray-800 ml-4 pl-6 space-y-8">
            {filteredUpdates.map((upd) => (
              <div key={upd.id} className="relative group">
                {/* Timeline Circle Bullet */}
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-indigo-500 bg-white dark:bg-gray-900 group-hover:scale-125 transition-transform" />
                <div className="bg-gray-55 dark:bg-gray-800/40 p-5 rounded-2xl border border-gray-200/50 dark:border-gray-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold tracking-wider text-indigo-600 dark:text-indigo-300 uppercase bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded border border-indigo-150 dark:border-indigo-900/40">
                        {upd.tag}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">{upd.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 flex items-center justify-center font-bold text-[10px]">
                        {upd.avatarInitials}
                      </div>
                      <span className="text-xs font-semibold text-gray-800 dark:text-gray-200">{upd.author} ({upd.role})</span>
                    </div>
                  </div>
                  <h4
                    onClick={() => setSelectedUpdate(upd)}
                    className="text-base font-bold text-gray-900 dark:text-white cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    {upd.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                    {upd.summary}
                  </p>
                  <button
                    onClick={() => setSelectedUpdate(upd)}
                    className="text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:underline cursor-pointer flex items-center gap-1"
                  >
                    Read Full Statement <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Timeline Update Modal */}
      {selectedUpdate && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedUpdate(null)}
          title={selectedUpdate.title}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap justify-between items-center text-xs text-gray-500 dark:text-gray-400 pb-2 border-b border-gray-200 dark:border-gray-800 gap-2">
              <span className="font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 border border-indigo-150 dark:border-indigo-900/40">
                {selectedUpdate.tag}
              </span>
              <span>Published {selectedUpdate.date} by {selectedUpdate.author} ({selectedUpdate.role})</span>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-3">
              <p className="font-medium text-base text-gray-800 dark:text-gray-100 border-l-4 border-indigo-500 pl-3">
                {selectedUpdate.summary}
              </p>
              <p>{selectedUpdate.content}</p>
              <p>For inquiries, follow-ups, or audit documentation, contact the coordinator panel listed on the helpdesk or reference this thread in discussions.</p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Leadership;
