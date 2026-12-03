import React, { useState } from 'react';

const TECHNICAL_QUESTIONS = [
  {
    id: 'redis',
    category: 'Distributed Caching',
    duration: '15 min',
    title: 'Mitigating Cache Stampede & Cache Penetration in Redis',
    description:
      'Design a cache resilience strategy for a high-throughput product catalog experiencing sudden cache expiration waves under concurrent loads exceeding 40,000 req/sec.',
    leftColTitle: 'Expected Architecture Patterns',
    leftColItems: [
      'Probabilistic early expiration (XFetch algorithm)',
      'Distributed mutex locks using Redis Redlock/SETNX',
      'Bloom filters for zero-hit key interception',
    ],
    rightColTitle: 'Evaluation Criteria',
    rightColItems: [
      'Cache consistency trade-offs (TTL vs event-driven invalidation)',
      'Handling node failovers and replica read delays',
    ],
    target: 'redis, sentinel, lua-scripts',
    gapInfo: {
      header: 'Redis Caching Gap',
      description:
        'Focus on Lua scripting for atomic lock releases, XFetch probabilistic early expiration, and Bloom filter memory sizing.',
      status: 'Priority: High',
    },
  },
  {
    id: 'message-queue',
    category: 'Asynchronous Pipelines',
    duration: '20 min',
    title: 'Exactly-Once Semantics & Dead-Letter Handlers in Distributed Queues',
    description:
      'How would you architect a payment ledger consumer using RabbitMQ or Kafka that guarantees idempotent processing, handles poison-pill payloads, and prevents consumer group rebalance storms?',
    leftColTitle: 'Key Principles',
    leftColItems: [
      'Transactional Outbox Pattern with CDC (Debezium)',
      'Unique idempotency keys stored with atomic conditional writes',
      'Exponential backoff with non-blocking retry exchanges',
    ],
    rightColTitle: 'Common Pitfalls',
    rightColItems: [
      'Blocking synchronous HTTP callbacks in queue workers',
      'Lack of telemetry when messages route to Dead Letter Queue (DLQ)',
    ],
    target: 'rabbitmq, kafka, idempotency',
    gapInfo: {
      header: 'Message Queue Gap',
      description:
        'Review Kafka static group membership, consumer poll intervals, and idempotent consumer deduplication tables.',
      status: 'Priority: Medium',
    },
  },
  {
    id: 'event-loop',
    category: 'Runtimes & Concurrency',
    duration: '10 min',
    title: 'Node.js / V8 Event Loop Phases & Microtask Starvation',
    description: (
      <>
        Analyze the execution order between{' '}
        <code className="bg-white/10 px-1.5 py-0.5 rounded text-white text-xs font-mono">
          process.nextTick()
        </code>
        ,{' '}
        <code className="bg-white/10 px-1.5 py-0.5 rounded text-white text-xs font-mono">
          Promise.then()
        </code>
        , and{' '}
        <code className="bg-white/10 px-1.5 py-0.5 rounded text-white text-xs font-mono">
          setImmediate()
        </code>
        . How do you prevent event-loop lag when handling compute-heavy transforms?
      </>
    ),
    leftColTitle: 'Execution Phasing',
    leftColItems: [
      'Timers → Pending Callbacks → Poll → Check → Close',
      'Microtasks resolve immediately after the current operation turns',
    ],
    rightColTitle: 'Solutions',
    rightColItems: [
      'Offload CPU work to Worker Threads or WebAssembly',
      'Chunk large iterations using asynchronous generators',
    ],
    target: 'libuv, microtasks, event-loop-lag',
    gapInfo: {
      header: 'Event Loop Gap',
      description:
        'Practice profiling event-loop delay with perf_hooks and partitioning CPU-bound work across Worker Threads.',
      status: 'Priority: High',
    },
  },
];

const SKILL_PILLS = [
  { id: 'redis', label: 'redis' },
  { id: 'message-queue', label: 'Message queue' },
  { id: 'event-loop', label: 'Event loop' },
];

export default function TechnicalReadinessDashboard() {
  const [activeTab, setActiveTab] = useState('technical');
  const [expandedCards, setExpandedCards] = useState({});
  const [selectedGap, setSelectedGap] = useState(null);

  const toggleAnswer = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectGap = (gapId) => {
    setSelectedGap((prev) => (prev === gapId ? null : gapId));
    setExpandedCards((prev) => ({ ...prev, [gapId]: true }));
  };

  const activeGapData = TECHNICAL_QUESTIONS.find((q) => q.id === selectedGap)?.gapInfo;

  return (
    <div className="bg-black text-[#f5f5f5] antialiased min-h-screen flex flex-col font-sans selection:bg-white/20 selection:text-white justify-center items-center p-3 md:p-6 lg:p-8 relative">
      {/* Custom utility styles matching original wireframe classes */}
      <style>{`
        .wireframe-container {
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 1.5rem;
          background: rgba(10, 10, 10, 0.75);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8);
        }
        .smoke-border-subtle {
          border-color: rgba(255, 255, 255, 0.08);
        }
        .smoke-glow-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }
        .smoke-glow-card:hover {
          border-color: rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.03);
        }
        .smoke-pill {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .smoke-pill:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.25);
        }
      `}</style>

      {/* Atmospheric delicate background smoke bursts */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-[25%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-white/[0.025] rounded-full blur-[140px]" />
        <div className="absolute -bottom-[20%] right-[10%] w-[600px] h-[400px] bg-white/[0.015] rounded-full blur-[120px]" />
      </div>

      {/* Main 3-Column Wireframe Frame */}
      <main className="relative z-10 w-full max-w-[1580px] h-[calc(100vh-2rem)] md:h-[calc(100vh-3rem)] max-h-[960px] min-h-[640px] flex flex-col">
        <div className="wireframe-container flex-1 flex flex-col lg:flex-row overflow-hidden backdrop-blur-xl">
          {/* Left Sidebar (Navigation) */}
          <aside className="w-full lg:w-72 border-b lg:border-b-0 lg:border-r smoke-border-subtle bg-black/60 p-8 flex flex-col justify-between shrink-0">
            <div>
              <nav className="space-y-4">
                {[
                  { id: 'technical', label: 'Technical questions' },
                  { id: 'behavioral', label: 'Behavioral questions' },
                  { id: 'roadmap', label: 'Road Map' },
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-white/[0.07] text-[#f5f5f5] border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.04)]'
                          : 'text-neutral-400 hover:text-[#f5f5f5] hover:bg-white/[0.03] border border-transparent'
                      }`}
                    >
                      <span className="tracking-wide">{tab.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Left Sidebar Footer */}
            <div className="text-[12px] text-neutral-500 pt-6 border-t border-white/5 space-y-1">
              <div className="text-neutral-400 font-medium">Syntropic Preparation</div>
              <div className="text-[11px] text-neutral-600">Technical Readiness v2.4</div>
            </div>
          </aside>

          {/* Center Content (Main Content Area) */}
          <section className="flex-1 bg-black/40 flex flex-col overflow-y-auto">
            {/* Minimal Content Header */}
            <div className="px-8 py-7 border-b smoke-border-subtle flex flex-wrap items-center justify-between gap-4 bg-black/60">
              <div>
                <h1 className="text-lg md:text-xl font-semibold text-[#f5f5f5] tracking-tight">
                  {activeTab === 'technical' && 'Technical Questions & Scenarios'}
                  {activeTab === 'behavioral' && 'Behavioral Questions & Leadership'}
                  {activeTab === 'roadmap' && 'Architectural Preparation Road Map'}
                </h1>
                <p className="text-xs text-neutral-400 mt-1">
                  Deep architectural problem scenarios and targeted system challenges.
                </p>
              </div>
              <div className="text-xs text-neutral-400 font-mono tracking-tight px-3 py-1 rounded-full border border-white/10 bg-white/[0.02]">
                {TECHNICAL_QUESTIONS.length} Challenges Active
              </div>
            </div>

            {/* Questions List Container */}
            <div className="p-6 md:p-8 space-y-4 flex-1">
              {activeTab === 'technical' ? (
                TECHNICAL_QUESTIONS.map((q) => {
                  const isExpanded = !!expandedCards[q.id];
                  const isHighlighted = selectedGap === q.id;

                  return (
                    <article
                      key={q.id}
                      className={`smoke-glow-card rounded-2xl p-6 relative group ${
                        isHighlighted ? '!border-white/30 bg-white/[0.04]' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2.5 flex-wrap text-[11px]">
                            <span className="px-2.5 py-0.5 rounded-full font-medium text-neutral-200 border border-white/15 bg-white/[0.04]">
                              {q.category}
                            </span>
                            <span className="text-neutral-500">• {q.duration}</span>
                          </div>
                          <h3 className="text-base font-medium text-[#f5f5f5] group-hover:text-white transition-colors">
                            {q.title}
                          </h3>
                          <p className="text-xs md:text-sm text-neutral-400 leading-relaxed max-w-3xl">
                            {q.description}
                          </p>
                        </div>

                        <button
                          onClick={() => toggleAnswer(q.id)}
                          title="Toggle details"
                          className="shrink-0 p-2 text-neutral-400 hover:text-white rounded-lg hover:bg-white/[0.05] transition"
                        >
                          <svg
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>

                      {/* Expandable Detail / Solution Area */}
                      {isExpanded && (
                        <div className="mt-5 pt-5 border-t border-white/5 text-xs text-neutral-300 space-y-4">
                          <div className="grid md:grid-cols-2 gap-4 bg-white/[0.02] p-4 rounded-xl border border-white/5">
                            <div>
                              <h4 className="font-medium text-white mb-2 tracking-wide">
                                {q.leftColTitle}
                              </h4>
                              <ul className="list-disc list-inside space-y-1.5 text-neutral-400">
                                {q.leftColItems.map((item, idx) => (
                                  <li key={idx}>{item}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-medium text-white mb-2 tracking-wide">
                                {q.rightColTitle}
                              </h4>
                              <ul className="list-disc list-inside space-y-1.5 text-neutral-400">
                                {q.rightColItems.map((item, idx) => (
                                  <li key={idx}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[11px] text-neutral-500 font-mono">
                              Target: {q.target}
                            </span>
                            <button className="px-3.5 py-1.5 bg-white/10 hover:bg-white hover:text-black text-neutral-200 rounded-lg text-xs font-medium transition duration-150">
                              Open Interactive Drill →
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })
              ) : (
                <div className="smoke-glow-card rounded-2xl p-8 text-center text-sm text-neutral-400">
                  Content for <span className="text-white font-medium">{activeTab}</span> module is ready to be populated.
                </div>
              )}
            </div>
          </section>

          {/* Right Sidebar (Skill Gaps) */}
          <aside className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l smoke-border-subtle bg-black/60 p-8 flex flex-col justify-between shrink-0">
            <div>
              <h2 className="text-sm font-semibold tracking-wide text-[#f5f5f5] mb-5">
                Skill Gaps
              </h2>

              <div className="flex flex-wrap gap-2.5 mb-7">
                {SKILL_PILLS.map((pill) => {
                  const isSelected = selectedGap === pill.id;
                  return (
                    <button
                      key={pill.id}
                      onClick={() => handleSelectGap(pill.id)}
                      className={`smoke-pill px-4 py-2 rounded-full text-xs font-medium active:scale-95 transition ${
                        isSelected
                          ? '!bg-white !text-black !border-white font-semibold'
                          : 'text-neutral-300'
                      }`}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              {/* Detail Card */}
              <div className="smoke-glow-card rounded-2xl p-5 text-xs space-y-3">
                <div className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                  {activeGapData ? activeGapData.header : 'Selected Analysis'}
                </div>
                <p className="text-neutral-300 leading-relaxed">
                  {activeGapData
                    ? activeGapData.description
                    : 'Select a skill gap above to inspect focused study recommendations and architecture targets.'}
                </p>
                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[11px]">
                  <span className="text-neutral-500">
                    {activeGapData ? activeGapData.status : 'Status: Ready'}
                  </span>
                  <button
                    onClick={() => selectedGap && toggleAnswer(selectedGap)}
                    className="text-white hover:underline font-medium"
                  >
                    Explore Drill →
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Indicator */}
            <div className="text-[11px] text-neutral-500 pt-6 border-t border-white/5">
              Target: Senior Distributed Systems
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}