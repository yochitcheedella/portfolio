import React, { useState } from 'react';
import {
  CONSTELLATION_BG_STARS,
  CONSTELLATION_EDGES,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  HERO_PLATES,
  JOURNAL_POSTS,
  LEADERSHIP_LIST,
  PROJECTS_LIST,
} from '../data/portfolio';

interface PortfolioSectionsProps {
  currentIdx: number;
  onSelectPlate: (idx: number) => void;
  onViewDetails: (idx: number) => void;
}

export const PortfolioSections: React.FC<PortfolioSectionsProps> = ({
  currentIdx,
  onSelectPlate,
  onViewDetails,
}) => {
  const [archiveFilter, setArchiveFilter] = useState<
    'all' | 'Overview' | 'Projects' | 'Experience' | 'Leadership'
  >('all');
  const [openJournal, setOpenJournal] = useState<string>('01');

  const visibleCards = HERO_PLATES.filter((p) =>
    archiveFilter === 'all' ? true : p.group === archiveFilter
  );

  const activePlate = HERO_PLATES[currentIdx];
  const cs = activePlate.caseStudy;

  return (
    <>
      {/* PROJECTS */}
      <section id="projects">
        <div className="sec-top mono">
          <span>(02)</span>
          <span>Projects · 2 entries</span>
        </div>
        <h3 className="title">
          Projects<em>.</em>
        </h3>

        {PROJECTS_LIST.map((proj) => (
          <div key={proj.title} className="xp">
            <div className="when mono">{proj.when}</div>
            <div className="who">
              <b>{proj.title}</b>
              <span>{proj.subtitle}</span>
              <div>
                <a
                  className="plink mono"
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <button
                  type="button"
                  className="plink mono"
                  style={{
                    background: 'none',
                    borderTop: 0,
                    borderLeft: 0,
                    borderRight: 0,
                    cursor: 'pointer',
                  }}
                  onClick={() => onViewDetails(proj.plateIdx)}
                >
                  Inspect in Constellation ↓
                </button>
              </div>
            </div>
            <ul>
              {proj.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* EXPERIENCE */}
      <section id="experience">
        <div className="sec-top mono">
          <span>(03)</span>
          <span>Experience · 3 roles</span>
        </div>
        <h3 className="title">
          Experience<em>.</em>
        </h3>

        {EXPERIENCE_LIST.map((exp) => (
          <div key={exp.org} className="xp">
            <div className="when mono">{exp.when}</div>
            <div className="who">
              <b>{exp.org}</b>
              <span>{exp.role}</span>
              <div>
                <button
                  type="button"
                  className="plink mono"
                  style={{
                    background: 'none',
                    borderTop: 0,
                    borderLeft: 0,
                    borderRight: 0,
                    cursor: 'pointer',
                  }}
                  onClick={() => onViewDetails(exp.plateIdx)}
                >
                  Inspect Stack &amp; Details ↓
                </button>
              </div>
            </div>
            <ul>
              {exp.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* EDUCATION */}
      <section id="education">
        <div className="sec-top mono">
          <span>(04)</span>
          <span>Education · 3 entries</span>
        </div>
        <h3 className="title">
          Education<em>.</em>
        </h3>
        {EDUCATION_LIST.map((edu) => (
          <div key={edu.org} className="xp">
            <div className="when mono">{edu.when}</div>
            <div className="who">
              <b>{edu.org}</b>
              <span>{edu.role}</span>
            </div>
            <ul>
              {edu.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* LEADERSHIP */}
      <section id="leadership">
        <div className="sec-top mono">
          <span>(05)</span>
          <span>Leadership · 4 positions</span>
        </div>
        <h3 className="title">
          Leadership<em>.</em>
        </h3>

        {LEADERSHIP_LIST.map((item) => (
          <div key={item.org} className="xp">
            <div className="when mono">{item.when}</div>
            <div className="who">
              <b>{item.org}</b>
              <span>{item.role}</span>
            </div>
            <ul>
              {item.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* CONSTELLATION + INLINE DETAILS BESIDE IT */}
      <section id="constellation">
        <div className="sec-top mono">
          <span>(06)</span>
          <span>Constellation · Click any star to view details beside</span>
        </div>
        <h3 className="title">
          Constel&shy;lation<em>.</em>
        </h3>

        <div className="const">
          <div className="sky-sticky">
            <div className="sky">
              <svg
                viewBox="0 0 600 465"
                role="img"
                aria-label="Constellation linking six portfolio sections"
              >
                <g>
                  {/* Subtle graph grid */}
                  {[120, 240, 360, 480].map((gx) => (
                    <line
                      key={`gx-${gx}`}
                      x1={gx}
                      y1={0}
                      x2={gx}
                      y2={465}
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="1"
                    />
                  ))}
                  {[93, 186, 279, 372].map((gy) => (
                    <line
                      key={`gy-${gy}`}
                      x1={0}
                      y1={gy}
                      x2={600}
                      y2={gy}
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Graph edges with active node highlighting */}
                  {CONSTELLATION_EDGES.map(([fromIdx, toIdx]) => {
                    const a = HERO_PLATES[fromIdx];
                    const b = HERO_PLATES[toIdx];
                    const isAdjacent =
                      fromIdx === currentIdx || toIdx === currentIdx;
                    return (
                      <line
                        key={`${a.n}-${b.n}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={isAdjacent ? '#e8321c' : '#3a3a36'}
                        strokeWidth={isAdjacent ? '1.6' : '1'}
                        strokeOpacity={isAdjacent ? '0.85' : '0.7'}
                      />
                    );
                  })}
                  {CONSTELLATION_BG_STARS.map(([x, y], k) => (
                    <circle
                      key={k}
                      cx={x}
                      cy={y}
                      r={k % 3 ? 1 : 1.6}
                      fill="#6b6962"
                    />
                  ))}
                </g>
                <g>
                  {HERO_PLATES.map((p, i) => (
                    <g
                      key={p.n}
                      className={`node ${i === currentIdx ? 'on' : ''}`}
                      tabIndex={0}
                      role="button"
                      aria-label={`${p.n} ${p.title}`}
                      onClick={() => onSelectPlate(i)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectPlate(i);
                        }
                      }}
                    >
                      <circle className="h" cx={p.x} cy={p.y} r="16" />
                      <circle className="c" cx={p.x} cy={p.y} r="6" />
                      <text x={p.x + 14} y={p.y + 4}>
                        {p.n} {p.short}
                      </text>
                    </g>
                  ))}
                </g>
              </svg>
            </div>
          </div>

          {/* Inline Case Study Panel beside the Constellation */}
          <aside className="const-detail" aria-live="polite">
            <div className="mono red">{activePlate.label}</div>
            <h4 className="cd-title">{activePlate.title}</h4>
            <div className="cd-role">{activePlate.role}</div>
            {activePlate.subtitle && (
              <div className="cd-sub">{activePlate.subtitle}</div>
            )}

            {(cs.location || cs.duration) && (
              <div className="cd-meta">
                {cs.location && (
                  <div>
                    <span className="mono">Location</span>
                    <b>{cs.location}</b>
                  </div>
                )}
                {cs.duration && (
                  <div>
                    <span className="mono">Duration</span>
                    <b>{cs.duration}</b>
                  </div>
                )}
              </div>
            )}

            <div className="cd-block">
              <h5 className="mono red">Overview</h5>
              <p>{cs.overview}</p>
            </div>

            {cs.problemStatement && cs.proposedSolution && (
              <div className="cd-two">
                <div className="cd-box">
                  <h5 className="mono red">Problem Statement</h5>
                  <p>{cs.problemStatement}</p>
                </div>
                <div className="cd-box">
                  <h5 className="mono red">Proposed Solution</h5>
                  <p>{cs.proposedSolution}</p>
                </div>
              </div>
            )}

            {cs.highlights && cs.highlights.length > 0 && (
              <div className="cd-block">
                <h5 className="mono red">{cs.highlightsTitle || 'Highlights'}</h5>
                <ul className="cd-list">
                  {cs.highlights.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            )}

            {cs.features && cs.features.length > 0 && (
              <div className="cd-block">
                <h5 className="mono red">Key Features</h5>
                <div className="cd-features">
                  {cs.features.map((f) => (
                    <div key={f.title} className="cd-feature-item">
                      <b>{f.title}</b>
                      <span>{f.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cs.skillGroups && cs.skillGroups.length > 0 && (
              <div className="cd-block">
                <h5 className="mono red">Technical Skills</h5>
                <div className="skills">
                  {cs.skillGroups.map((sg) => (
                    <div key={sg.label}>
                      <h4>{sg.label}</h4>
                      <p>{sg.items}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cs.leadershipItems && cs.leadershipItems.length > 0 && (
              <div className="cd-block">
                <h5 className="mono red">Positions &amp; Responsibilities</h5>
                <div className="cd-features">
                  {cs.leadershipItems.map((item) => (
                    <div key={item.org} className="cd-feature-item">
                      <b>{item.org}</b>
                      <div className="mono red" style={{ margin: '3px 0 6px' }}>
                        {item.position}
                      </div>
                      <ul className="cd-list" style={{ marginTop: 0 }}>
                        {item.responsibilities.map((r, rIdx) => (
                          <li key={rIdx}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {cs.techTable && cs.techTable.length > 0 && (
              <div className="cd-block">
                <h5 className="mono red">Tech Stack</h5>
                <table className="cs-table">
                  <thead>
                    <tr>
                      <th>Component</th>
                      <th>Technology</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cs.techTable.map((row) => (
                      <tr key={row.component}>
                        <td>{row.component}</td>
                        <td>{row.technology}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {cs.techStack && cs.techStack.length > 0 && (
              <div className="cd-block">
                <h5 className="mono red">Technologies Used</h5>
                <div className="cs-pills">
                  {cs.techStack.map((t) => (
                    <span key={t} className="cs-pill">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activePlate.diagram === 'redtag' && (
              <div className="cd-block">
                <h5 className="mono red">System Architecture &amp; Polygon ROI</h5>
                <div className="diagram-box">
                  <svg viewBox="0 0 520 155" role="img" aria-label="Red Tag Monitor architecture pipeline">
                    <rect x="8" y="20" width="90" height="44" className="diag-node" />
                    <text x="53" y="46" textAnchor="middle" className="diag-txt">CCTV STREAM</text>
                    <line x1="98" y1="42" x2="122" y2="42" className="diag-arrow" />

                    <rect x="122" y="20" width="96" height="44" className="diag-node" />
                    <text x="170" y="46" textAnchor="middle" className="diag-txt">COCO-SSD</text>
                    <line x1="218" y1="42" x2="242" y2="42" className="diag-arrow" />

                    <rect x="242" y="20" width="106" height="44" className="diag-node diag-accent" />
                    <text x="295" y="46" textAnchor="middle" className="diag-txt">POLYGON ROI</text>
                    <line x1="348" y1="42" x2="372" y2="42" className="diag-arrow" />

                    <rect x="372" y="20" width="136" height="44" className="diag-node" />
                    <text x="440" y="46" textAnchor="middle" className="diag-txt">RFID + 5S CHECK</text>

                    <line x1="440" y1="64" x2="440" y2="92" className="diag-arrow" />
                    <rect x="275" y="92" width="233" height="44" className="diag-node diag-accent" />
                    <text x="391" y="118" textAnchor="middle" className="diag-txt">ALERTS · EVIDENCE · DASHBOARD</text>

                    <polygon points="24,132 104,92 220,104 190,140" className="diag-roi" />
                    <text x="122" y="122" textAnchor="middle" className="diag-sub">RESTRICTED ZONE ROI</text>
                  </svg>
                </div>
              </div>
            )}

            {activePlate.diagram === 'rk' && (
              <div className="cd-block">
                <h5 className="mono red">Responsive Layout Preview</h5>
                <div className="diagram-box">
                  <svg viewBox="0 0 520 140" role="img" aria-label="RK Furnishings desktop and mobile layout preview">
                    <rect x="16" y="14" width="310" height="112" className="diag-node" />
                    <line x1="16" y1="32" x2="326" y2="32" className="diag-arrow" />
                    <text x="28" y="26" className="diag-sub">DESKTOP · RK FURNISHINGS</text>
                    <rect x="28" y="44" width="88" height="68" className="diag-roi" />
                    <rect x="126" y="44" width="88" height="68" className="diag-roi" />
                    <rect x="224" y="44" width="88" height="68" className="diag-roi" />

                    <rect x="364" y="14" width="136" height="112" className="diag-node diag-accent" />
                    <line x1="364" y1="32" x2="500" y2="32" className="diag-arrow" />
                    <text x="376" y="26" className="diag-sub">MOBILE UI</text>
                    <rect x="378" y="42" width="108" height="34" className="diag-roi" />
                    <rect x="378" y="84" width="108" height="34" className="diag-roi" />
                  </svg>
                </div>
              </div>
            )}

            {(cs.links?.length || cs.relatedPlateIdx !== undefined) && (
              <div className="cd-links">
                {cs.links?.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn primary mono"
                  >
                    {l.label} ↗
                  </a>
                ))}
                {cs.relatedPlateIdx !== undefined && (
                  <button
                    type="button"
                    className="btn mono"
                    onClick={() => onSelectPlate(cs.relatedPlateIdx!)}
                  >
                    See 04. Red Tag Monitor →
                  </button>
                )}
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* PLATES */}
      <section id="plates">
        <div className="sec-top mono">
          <span>(07)</span>
          <span>Archive · 06 interactive sections</span>
        </div>
        <h3 className="title">
          Plates<em>.</em>
        </h3>
        <div className="chips">
          {(['all', 'Overview', 'Projects', 'Experience', 'Leadership'] as const).map(
            (group) => (
              <button
                key={group}
                type="button"
                className={`chip ${archiveFilter === group ? 'on' : ''}`}
                onClick={() => setArchiveFilter(group)}
              >
                {group === 'all' ? 'All' : group}
              </button>
            )
          )}
        </div>

        <div className="cards">
          {visibleCards.map((p) => {
            const idx = HERO_PLATES.findIndex((item) => item.n === p.n);
            return (
              <button
                key={p.n}
                type="button"
                className="pc"
                onClick={() => onViewDetails(idx)}
              >
                <div>
                  <div className="n">{p.n}</div>
                  <h5>{p.title}</h5>
                  <p>{p.desc}</p>
                </div>
                <div className="tags mono">
                  {p.group} · {p.tags}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* JOURNAL */}
      <section id="journal">
        <div className="sec-top mono">
          <span>(08)</span>
          <span>Journal · Engineering &amp; Build Notes</span>
        </div>
        <h3 className="title">
          Journal<em>.</em>
        </h3>
        <div className="cards">
          {JOURNAL_POSTS.map((post) => {
            const isOpen = (openJournal || '01') === post.n;
            return (
              <div
                key={post.n}
                className={`pc ${isOpen ? 'journal-card-active' : ''}`}
                role="button"
                tabIndex={0}
                onClick={() => setOpenJournal(post.n)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setOpenJournal(post.n);
                  }
                }}
              >
                <div>
                  <div className="mono red" style={{ marginBottom: 10 }}>
                    {post.n} · {post.angle} · {post.date}
                  </div>
                  <h5 style={{ marginTop: 0 }}>{post.title}</h5>
                  <p>{post.summary}</p>
                </div>
                <div className="tags mono">
                  {post.readTime} · {isOpen ? 'Viewing below ↓' : 'Read full note →'}
                </div>
              </div>
            );
          })}
        </div>

        {(() => {
          const activePost =
            JOURNAL_POSTS.find((p) => p.n === (openJournal || '01')) ||
            JOURNAL_POSTS[0];
          return (
            <article className="journal-reader" aria-live="polite">
              <div>
                <div className="mono red">
                  {activePost.n} · {activePost.angle} · {activePost.date}
                </div>
                <h4>{activePost.title}</h4>
                <div className="cs-pills" style={{ marginTop: 16 }}>
                  {activePost.stack.map((tech) => (
                    <span key={tech} className="cs-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="mono red" style={{ marginBottom: 6 }}>
                  Context &amp; Problem
                </div>
                <p>{activePost.context}</p>

                <div className="mono red" style={{ marginBottom: 6, marginTop: 16 }}>
                  Engineering Approach
                </div>
                <p>{activePost.approach}</p>

                <div className="mono red" style={{ marginBottom: 6, marginTop: 16 }}>
                  Key Takeaways
                </div>
                <ul>
                  {activePost.takeaways.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })()}
      </section>
    </>
  );
};
