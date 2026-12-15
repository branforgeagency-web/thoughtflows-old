const cycleSteps = [
  "Patient registration",
  "Eligibility check",
  "Coding & charge entry",
  "Claim submission",
  "Payment posting",
  "AR follow-up & denials",
];

const overviewStages = [
  {
    range: "Modules 1–3",
    title: "Insurance & Eligibility",
    text: "Master U.S. healthcare basics and verify patient insurance eligibility and benefits accurately before every visit.",
  },
  {
    range: "Modules 4–6",
    title: "Claim Coding & Billing",
    text: "Prepare and submit clean claims on CMS-1500 and UB-04 forms with accurate charge entry and coding alignment.",
  },
  {
    range: "Modules 7–9",
    title: "AR Calls & Denials",
    text: "Practice mock AR follow-up calls to US insurance companies, identify denial reasons, and write appeals.",
  },
  {
    range: "Modules 10–11",
    title: "EOBs, KPIs & Placement",
    text: "Read EOBs, post payments, track RCM KPIs, and earn your completion certificate with resume prep and mock interviews.",
  },
];

const tickerItems = [
  "Eligibility verification",
  "Prior authorization",
  "Charge entry",
  "CMS-1500 & UB-04",
  "Claim submission",
  "Payment posting",
  "AR follow-up",
  "Denial management",
  "Appeals",
  "RCM KPIs",
];

const bentoTints = ["rcx-tint-teal", "rcx-tint-cream", "rcx-tint-sky", "rcx-tint-mint", "rcx-tint-rose", "rcx-tint-sand"];

const RCM = () => {
  const { setIsOpen } = useContext(PopupContext);
  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const activeModule = trainingModules[openModule] || trainingModules[0];

  const renderModuleDetail = (mod) => (
    <div className="rcx-eob">
      <div className="rcx-eob-head">
        <span className="rcx-mono">STATEMENT · MODULE {String(mod.num).padStart(2, "0")} OF {trainingModules.length}</span>
        <span className="rcx-eob-paid">COVERED</span>
      </div>
      <h3 className="rcx-h3">{mod.title}</h3>
      <p className="rcx-eob-summary">{mod.summary}</p>
      <ol className="rcx-eob-lines">
        {mod.topics.map((topic, t) => (
          <li key={t}>
            <span className="rcx-mono rcx-eob-ln">{String(t + 1).padStart(2, "0")}</span>
            <span className="rcx-eob-topic">{topic}</span>
            <Check className="rcx-eob-check" aria-hidden="true" />
          </li>
        ))}
      </ol>
      <div className="rcx-eob-progress" aria-hidden="true">
        <span style={{ width: `${(mod.num / trainingModules.length) * 100}%` }} />
      </div>
      <p className="rcx-mono rcx-eob-foot">
        Course progress {Math.round((mod.num / trainingModules.length) * 100)}%
      </p>
    </div>
  );

  return (
    <div className="rcm-page rcx">
      <Helmet>
        <title>Revenue Cycle Management Course | RCM Training – ThoughtFlows</title>
        <meta
          name="description"
          content="Join ThoughtFlows' revenue cycle management course. Learn medical billing, AR follow-up and denial management with placement support. Online & offline."
        />
        <meta
          name="keywords"
          content="revenue cycle management course, RCM course, RCM training, medical billing course, AR caller training, denial management course"
        />
        <link rel="canonical" href="https://thoughtflows.in/revenue-cycle-management-course" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Revenue Cycle Management Course with Placement Support | ThoughtFlows" />
        <meta
          property="og:description"
          content="Join ThoughtFlows' revenue cycle management course. Learn medical billing, AR follow-up and denial management with placement support. Online & offline."
        />
        <meta property="og:url" content="https://thoughtflows.in/revenue-cycle-management-course" />
        <meta property="og:image" content={rcmTrainingImg} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Revenue Cycle Management Course with Placement Support | ThoughtFlows" />
        <meta
          name="twitter:description"
          content="Join ThoughtFlows' revenue cycle management course. Learn medical billing, AR follow-up and denial management with placement support. Online & offline."
        />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      {/* ============ 1. HERO — "Claim in motion" ============ */}
      <section className="rcx-hero">
        <div className="rcx-hero-grid rcx-wrap">
          <div className="rcx-hero-copy">
            <span className="rcx-claim-tag rcx-mono">
              <span className="rcx-dot" /> CLAIM #TF-RCM · ADMISSIONS OPEN
            </span>
            <p className="rcx-hero-eyebrow">
              Learn with AI-integrated <strong>Revenue Cycle Management Curriculum</strong>
            </p>
            <h1 className="rcx-h1">
              Revenue Cycle Management <span className="rcx-ink">(RCM) Course</span>
              <span className="rcx-h1-sub">Online &amp; Offline</span>
            </h1>
            <p className="rcx-hero-lead">
              Follow a medical claim from the front desk to the final payment, and learn
              every job along the way: billing, AR follow-up and denial management.
            </p>

            <dl className="rcx-hero-specs">
              <div>
                <dt>Training scope</dt>
                <dd>11 Modules</dd>
              </div>
              <div>
                <dt>Mode of training</dt>
                <dd>Live Online · 14 India Locations</dd>
              </div>
              <div>
                <dt>Batches</dt>
                <dd>Weekday &amp; Weekend</dd>
              </div>
            </dl>

            <div className="rcx-cta-row">
              <button type="button" onClick={() => setIsOpen(true)} className="rcx-btn rcx-btn-amber">
                Apply Now <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="https://wa.me/919384576852"
                target="_blank"
                rel="noopener noreferrer"
                className="rcx-btn rcx-btn-ghost"
              >
                <FaWhatsapp className="w-4 h-4 text-[#1fa855]" /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="rcx-hero-visual">
            <div className="rcx-hero-photo">
              <img
                src={rcmTrainingImg}
                alt="ThoughtFlows RCM classroom training with AR calling and medical billing practice"
              />
            </div>

            <div className="rcx-claim-card" aria-hidden="true">
              <div className="rcx-claim-card-top rcx-mono">
                <span>CMS-1500</span>
                <span>TF-0426</span>
              </div>
              <ul>
                <li><Check /> Eligibility verified</li>
                <li><Check /> CPT · ICD-10-CM coded</li>
                <li><Check /> Clean claim submitted</li>
                <li><Check /> ERA posted</li>
              </ul>
              <span className="rcx-stamp">PAID</span>
            </div>

            <div className="rcx-seal">
              <span className="rcx-seal-num">30,000+</span>
              <span className="rcx-seal-txt">students placed</span>
              <span className="rcx-seal-sub">35,000+ trained</span>
            </div>
          </div>
        </div>

        <div className="rcx-ticker" aria-hidden="true">
          <div className="rcx-ticker-track">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} className="rcx-mono">
                {item} <i>✚</i>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 2. COURSE OVERVIEW — "Claim track" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-overview-head">
          <div>
            <span className="rcx-kicker">Course Details</span>
            <h2 className="rcx-h2">Course overview</h2>
            <p className="rcx-lead">
              Learn every step of the revenue cycle in healthcare, from verifying insurance
              to collecting payment. ThoughtFlows trains you for accounts receivable,
              billing, and denial management roles with job placement assistance.
            </p>
          </div>
          <div className="rcx-receipt">
            <p className="rcx-mono rcx-receipt-title">COURSE SUMMARY</p>
            <div className="rcx-receipt-row"><span>Modules</span><b>11</b></div>
            <div className="rcx-receipt-row"><span>Certification path</span><b>AAPC CPB</b></div>
            <div className="rcx-receipt-row"><span>Centres</span><b>14 + Live Online</b></div>
            <div className="rcx-receipt-row rcx-receipt-total"><span>Placement support</span><b>Included</b></div>
          </div>
        </div>

        <div className="rcx-track">
          <div className="rcx-track-line" aria-hidden="true"><span className="rcx-track-pulse" /></div>
          {overviewStages.map((stage, i) => (
            <article key={i} className="rcx-stub">
              <span className="rcx-stub-node">{i + 1}</span>
              <span className="rcx-mono rcx-stub-range">{stage.range}</span>
              <h3 className="rcx-h3">{stage.title}</h3>
              <p>{stage.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============ 3. WHAT IS RCM — "Cycle dial" + clipboard ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-what">
            <div className="rcx-dial" aria-label="The six stages of the revenue cycle">
              <div className="rcx-dial-ring" aria-hidden="true" />
              <div className="rcx-dial-core">
                <span className="rcx-mono">THE</span>
                <b>Revenue</b>
                <b>Cycle</b>
              </div>
              {cycleSteps.map((step, i) => (
                <div key={i} className="rcx-dial-node" style={{ "--i": i }}>
                  <span className="rcx-dial-num">{i + 1}</span>
                  <span className="rcx-dial-label">{step}</span>
                </div>
              ))}
            </div>

            <div className="rcx-what-copy">
              <span className="rcx-kicker">The basics</span>
              <h2 className="rcx-h2">What is Revenue Cycle Management?</h2>
              <p className="rcx-lead">
                Revenue Cycle Management involves the activities of a health care
                organization to generate revenue from the care they provide to a patient.
                It includes many steps, from the patient’s first visit to collect
                information to file an insurance claim, to ultimately collecting payment
                on that claim.
              </p>
              <p>
                Hospitals and doctors’ offices outsource the majority of these functions to
                be done in India, creating a large segment of the health care BPO industry.
                The ThoughtFlows revenue cycle management course trains you in the full
                cycle, so you understand both the billing side and the coding side of
                healthcare revenue.
              </p>
            </div>
          </div>

          <div className="rcx-duties">
            <div className="rcx-clipboard">
              <span className="rcx-clip" aria-hidden="true" />
              <h2 className="rcx-h2 rcx-h2-sm">What does an RCM professional do?</h2>
              <p>
                RCM staff ensure health care facilities are reimbursed in full for the care
                they provide. As a result, they impact a hospital’s bottom line and there
                will always be job openings in this field.
              </p>
              <ul className="rcx-ruled">
                {rcmDuties.map((duty, i) => (
                  <li key={i}>
                    <span className="rcx-tick"><Check /></span>
                    {duty}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rcx-polaroids">
              <figure className="rcx-polaroid rcx-polaroid-a">
                <span className="rcx-tape" aria-hidden="true" />
                <img src={rcmWorkflowImg} alt="6-stage Healthcare Revenue Cycle Management lifecycle illustration" />
                <figcaption>The revenue cycle, end to end</figcaption>
              </figure>
              <figure className="rcx-polaroid rcx-polaroid-b">
                <span className="rcx-tape" aria-hidden="true" />
                <img src={classroomImg} alt="ThoughtFlows healthcare billing and coding classroom" />
                <figcaption>Our classroom</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 4. WHY RCM CAREER — "Growth chart" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-split-head">
          <div>
            <span className="rcx-kicker">Career growth</span>
            <h2 className="rcx-h2">Why choose RCM as a career?</h2>
          </div>
          <p className="rcx-lead">
            Start as a fresher on the phones or the billing desk, then climb, one step at a
            time, to running whole RCM operations.
          </p>
        </div>

        <div className="rcx-chart">
          <div className="rcx-chart-grid" aria-hidden="true" />
          {careerPathSteps.map((s, i) => (
            <div key={i} className="rcx-bar" style={{ "--h": `${42 + i * 14}%` }}>
              <div className="rcx-bar-label">
                <span className="rcx-mono">{s.step}</span>
                <h3 className="rcx-h3">{s.role}</h3>
                <p>{s.summary}</p>
              </div>
              <div className="rcx-bar-fill"><span>{String(i + 1).padStart(2, "0")}</span></div>
            </div>
          ))}
        </div>

        <div className="rcx-tags">
          {careerReasons.map((r, i) => (
            <div key={i} className="rcx-tag-card">
              <span className="rcx-tag-hole" aria-hidden="true" />
              <h3 className="rcx-h3">{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ 5. RCM VS CODING — "Versus spine" ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="rcx-kicker">Compare</span>
            <h2 className="rcx-h2">RCM vs medical coding</h2>
            <p className="rcx-lead">
              Which course is right for you? RCM covers the whole payment process, while
              medical coding focuses on one step of it: turning medical records into codes.
            </p>
          </div>

          <div className="rcx-vs" role="table" aria-label="RCM compared with medical coding">
            <div className="rcx-vs-row rcx-vs-headrow" role="row">
              <div className="rcx-vs-cell rcx-vs-rcm" role="columnheader">Revenue cycle management</div>
              <div className="rcx-vs-mid" role="columnheader"><span className="rcx-vs-badge">VS</span></div>
              <div className="rcx-vs-cell rcx-vs-code" role="columnheader">Medical coding</div>
            </div>
            {comparisonRows.map((row, i) => (
              <div key={i} className="rcx-vs-row" role="row">
                <div className="rcx-vs-cell rcx-vs-rcm" role="cell">{row.rcm}</div>
                <div className="rcx-vs-mid" role="rowheader"><span>{row.aspect}</span></div>
                <div className="rcx-vs-cell rcx-vs-code" role="cell">{row.coding}</div>
              </div>
            ))}
          </div>

          <p className="text-center mt-8 mb-0 text-[#334155]">
            Not sure which suits you?{" "}
            <button type="button" onClick={() => setIsOpen(true)} className="rcx-textlink">
              Talk to a ThoughtFlows counsellor
            </button>
            , or combine both courses (see{" "}
            <Link to="/cpc" className="rcx-textlink">CPC</Link> and{" "}
            <Link to="/cpb" className="rcx-textlink">CPB</Link>) for a wider career choice.
          </p>
        </div>
      </section>

      {/* ============ 6. TRAINING DETAILS — "Day dials" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-split-head">
          <div>
            <span className="rcx-kicker">Training details</span>
            <h2 className="rcx-h2">Batch timings that fit your life</h2>
          </div>
          <p className="rcx-lead">
            Classes run at our 14 branches across India and live online, with flexible
            weekday and weekend schedules plus affordable fees and EMI options.
          </p>
        </div>

        <div className="rcx-batches">
          <div className="rcx-batch">
            <svg viewBox="0 0 200 90" className="rcx-arc" aria-hidden="true">
              <path d="M10 85 A90 90 0 0 1 190 85" />
              <circle cx="38" cy="38" r="9" className="rcx-sun" />
            </svg>
            <Sunrise className="rcx-batch-icon" />
            <h3 className="rcx-h3">Morning Batches</h3>
            <p>For full-time learners who want dedicated daytime training</p>
          </div>
          <div className="rcx-batch">
            <svg viewBox="0 0 200 90" className="rcx-arc" aria-hidden="true">
              <path d="M10 85 A90 90 0 0 1 190 85" />
              <circle cx="166" cy="46" r="9" className="rcx-sun rcx-sun-dusk" />
            </svg>
            <Sunset className="rcx-batch-icon" />
            <h3 className="rcx-h3">Evening Batches</h3>
            <p>For working professionals, after regular office hours</p>
          </div>
          <div className="rcx-batch">
            <div className="rcx-week" aria-hidden="true">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <span key={i} className={i > 4 ? "on" : ""}>{d}</span>
              ))}
            </div>
            <CalendarDays className="rcx-batch-icon" />
            <h3 className="rcx-h3">Weekend Batches</h3>
            <p>Convenient schedules if your weekdays are busy</p>
          </div>
        </div>
      </section>

      {/* ============ 7. WHY THOUGHTFLOWS — "Bento" ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <span className="rcx-kicker">The ThoughtFlows difference</span>
              <h2 className="rcx-h2">Why choose ThoughtFlows</h2>
            </div>
            <p className="rcx-lead">
              A training partner that stays with you from the first class to your first
              job offer.
            </p>
          </div>

          <div className="rcx-bento">
            {whyThoughtFlows.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className={`rcx-bento-tile ${bentoTints[idx % bentoTints.length]} ${idx === 0 ? "rcx-bento-hero" : ""}`}>
                  {idx === 0 && <span className="rcx-bento-big">35,000+</span>}
                  <span className="rcx-squircle"><Icon /></span>
                  <h3 className="rcx-h3">{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 8. COURSE FEATURES — "Folder tabs" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="rcx-kicker">Inside the course</span>
          <h2 className="rcx-h2">Course features</h2>
        </div>
        <div className="rcx-folders">
          {courseFeatures.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="rcx-folder">
                <span className="rcx-folder-tab rcx-mono">FILE {String(i + 1).padStart(2, "0")}</span>
                <Icon className="rcx-folder-icon" />
                <h3 className="rcx-h3">{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============ 9. MODULES — "EOB ledger" ============ */}
      <section className="rcx-section rcx-band-ice" id="rcm-all-modules">
        <div className="rcx-wrap">
          <div className="rcx-split-head">
            <div>
              <span className="rcx-kicker">Syllabus</span>
              <h2 className="rcx-h2">11 modules, one complete cycle</h2>
            </div>
            <p className="rcx-lead">
              Pick a module to open its statement. Each line item is a topic you will
              practise in class.
            </p>
          </div>

          <div className="rcx-ledger">
            <ul className="rcx-ledger-list">
              {trainingModules.map((mod, idx) => {
                const isActive = openModule === idx;
                return (
                  <li key={mod.num}>
                    <button
                      type="button"
                      onClick={() => setOpenModule(idx)}
                      aria-expanded={isActive}
                      className={`rcx-ledger-row ${isActive ? "is-active" : ""}`}
                    >
                      <span className="rcx-mono rcx-ledger-num">{String(mod.num).padStart(2, "0")}</span>
                      <span className="rcx-ledger-title">{mod.title}</span>
                      <span className="rcx-ledger-dots" aria-hidden="true" />
                      <span className="rcx-mono rcx-ledger-count">{mod.topics.length} topics</span>
                    </button>
                    {isActive && <div className="rcx-ledger-inline">{renderModuleDetail(mod)}</div>}
                  </li>
                );
              })}
            </ul>
            <div className="rcx-ledger-panel">{renderModuleDetail(activeModule)}</div>
          </div>
        </div>
      </section>

      {/* ============ 10. SOFTWARE — "Keycaps" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-split-head">
          <div>
            <span className="rcx-kicker">Tools</span>
            <h2 className="rcx-h2">Software and tools covered</h2>
          </div>
          <p className="rcx-lead">
            Get familiar with the kinds of systems RCM teams use every day, through demo
            versions and simulated work screens.
          </p>
        </div>
        <div className="rcx-keyboard">
          {softwareTools.map((item, idx) => (
            <div key={idx} className="rcx-key-row">
              <div className="rcx-key-cat">
                <h3 className="rcx-h3">{item.category}</h3>
                <p>{item.purpose}</p>
              </div>
              <div className="rcx-keys">
                {item.chips.map((chip, c) => (
                  <span key={c} className="rcx-key">{chip}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ 11. CAREERS — "ID badges" ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap rcx-careers">
          <div className="rcx-careers-photo">
            <img src={rcmCareerImg} alt="Healthcare RCM professionals collaborating in a modern billing office" />
            <div className="rcx-careers-sticker">
              <Briefcase />
              <span>7 job roles<br />open to freshers &amp; up</span>
            </div>
          </div>
          <div>
            <span className="rcx-kicker">Jobs</span>
            <h2 className="rcx-h2">Career opportunities</h2>
            <p className="rcx-lead">
              RCM graduates work in healthcare outsourcing companies, hospital billing
              teams, medical billing firms and insurance companies.
            </p>
            <div className="rcx-badges">
              {careerRoles.map((item, idx) => (
                <div key={idx} className="rcx-badge">
                  <span className="rcx-badge-slot" aria-hidden="true" />
                  <h3 className="rcx-h3">{item.role}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="rcx-cert-note">
              <BadgeCheck />
              <p>
                <b>Certification path.</b> The course prepares you for entry-level jobs on
                its own. To grow further, take AAPC's{" "}
                <Link to="/cpb" className="rcx-textlink">Certified Professional Biller (CPB)</Link>{" "}
                exam (135 MCQs, 4 hours) or add{" "}
                <Link to="/cpc" className="rcx-textlink">CPC training</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 12. PLACEMENT — "Route map" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="rcx-kicker">Placement support</span>
          <h2 className="rcx-h2">From classroom to your first payslip</h2>
          <p className="rcx-lead">
            ThoughtFlows has placed more than 30,000 students. Once you join our revenue
            cycle management course, our placement team works with you from your first mock
            interview until you join your first company.
          </p>
        </div>
        <ol className="rcx-route">
          {placementSteps.map((step, i) => (
            <li key={i} className="rcx-route-stop">
              <span className="rcx-route-pin"><span>{i + 1}</span></span>
              <div className="rcx-route-card">
                <h3 className="rcx-h3">{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ============ 13. WHO CAN JOIN — "Admission ticket" ============ */}
      <section className="rcx-section rcx-band-ice">
        <div className="rcx-wrap">
          <p className="rcx-start-line">Start Your RCM Career with ThoughtFlows</p>
          <div className="rcx-ticket">
            <div className="rcx-ticket-main">
              <span className="rcx-kicker">Eligibility Criteria</span>
              <h2 className="rcx-h2">Who can join</h2>
              <p>
                You don't need a medical background to join the revenue cycle management
                course. The course suits:
              </p>
              <ul className="rcx-ticket-list">
                {eligibilityProfiles.map((p, i) => (
                  <li key={i}><CheckCircle2 /> {p}</li>
                ))}
              </ul>
            </div>
            <div className="rcx-ticket-stub">
              <span className="rcx-mono rcx-stub-admit">ADMIT ONE</span>
              <span className="rcx-stub-course">RCM Batch</span>
              <img src={rcmTrainingImg} alt="Graduates and professionals training for RCM roles" />
              <button type="button" onClick={() => setIsOpen(true)} className="rcx-btn rcx-btn-amber rcx-btn-block">
                Apply Now <ArrowUpRight className="w-5 h-5" />
              </button>
              <a
                href="https://wa.me/919384576852"
                target="_blank"
                rel="noopener noreferrer"
                className="rcx-btn rcx-btn-ghost rcx-btn-block"
              >
                <FaWhatsapp className="w-4 h-4 text-[#1fa855]" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 14. TRAINERS — "Arch portraits" ============ */}
      <section className="rcx-section rcx-wrap">
        <div className="rcx-split-head">
          <div>
            <span className="rcx-kicker">Faculty</span>
            <h2 className="rcx-h2">Meet your trainers</h2>
          </div>
          <p className="rcx-lead">
            Our trainers are certified professionals who have worked in US healthcare
            billing and coding.
          </p>
        </div>
        <div className="rcx-trainers">
          <div className="rcx-trainer">
            <div className="rcx-arch">
              <img src={keerthikaImg} alt="Keerthika - Training Manager, ThoughtFlows" />
            </div>
            <div>
              <h3 className="rcx-h3">Keerthika – Training Manager, ThoughtFlows</h3>
              <div className="rcx-creds">
                <span>CPC certified</span>
                <span>CPMA certified</span>
                <span>6 years of training</span>
              </div>
              <p>Leads curriculum quality and trainer standards across ThoughtFlows programmes.</p>
            </div>
          </div>
          <div className="rcx-trainer">
            <div className="rcx-arch rcx-arch-amber">
              <img src={rcmTrainerImg} alt="RCM and AR Domain Specialist at ThoughtFlows" />
            </div>
            <div>
              <h3 className="rcx-h3">RCM &amp; AR Domain Specialists</h3>
              <div className="rcx-creds">
                <span>CPB / CPC certified</span>
                <span>US Healthcare Billing &amp; AR Veterans</span>
              </div>
              <p>
                Dedicated RCM practitioners with hands-on experience in US payer follow-up,
                denial appeals, and claim resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 15. FAQ — "Conversation" ============ */}
      <section className="rcx-section rcx-band-cream">
        <div className="rcx-wrap rcx-faq">
          <aside className="rcx-faq-side">
            <span className="rcx-kicker">FAQ</span>
            <h2 className="rcx-h2">Frequently asked questions</h2>
            <div className="rcx-faq-help">
              <MessageCircle />
              <p>Still have a question? Our counsellors reply on WhatsApp.</p>
              <a href="https://wa.me/919384576852" target="_blank" rel="noopener noreferrer" className="rcx-btn rcx-btn-ghost">
                <FaWhatsapp className="w-4 h-4 text-[#1fa855]" /> Ask on WhatsApp
              </a>
            </div>
          </aside>
          <div className="rcx-faq-list">
            {faqItems.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className={`rcx-q ${isOpen ? "is-open" : ""}`}>
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : idx)} aria-expanded={isOpen}>
                    <span>{faq.q}</span>
                    <span className="rcx-q-icon">{isOpen ? <Minus /> : <Plus />}</span>
                  </button>
                  {isOpen && (
                    <div className="rcx-a">
                      <span className="rcx-a-avatar rcx-mono">TF</span>
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ 16. THOUGHTFLOWS OFFERS — "Index cards" ============ */}
      <section className="rcx-section rcx-wrap">
        <p className="rcx-offers-title">THOUGHTFLOWS OFFERS</p>
        <div className="rcx-offers">
          {relatedOffers.map((offer, idx) => (
            <Link key={idx} to={offer.path} className="rcx-offer">
              <span className="rcx-offer-code rcx-mono">{offer.path.replace("/", "").toUpperCase()}</span>
              <span className="rcx-offer-arrow"><ArrowUpRight /></span>
              <GraduationCap className="rcx-offer-icon" />
              <h3 className="rcx-h3">{offer.title}</h3>
              <div className="rcx-offer-meta">
                <span><Clock /> {offer.duration}</span>
                <span>{offer.mode}</span>
              </div>
              <p>{offer.desc}</p>
              <span className="rcx-offer-more">Explore more details</span>
            </Link>
          ))}
        </div>

        <div className="rcx-contact">
          <p>
            Call / WhatsApp: <a href="tel:+919384576852">+91 93845 76852</a> · Email:{" "}
            <a href="mailto:info@thoughtflows.in">info@thoughtflows.in</a>
          </p>
          <Link to="/contact" className="rcx-btn rcx-btn-teal">
            Contact Us <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default RCM;
