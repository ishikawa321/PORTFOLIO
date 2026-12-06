import { useId } from "react";

export default function ProjectPreview({
  kind,
}: {
  kind: "web" | "mobile" | "desktop";
}) {
  const chartId = useId();
  if (kind === "mobile")
    return (
      <div className="project-art art-mobile" aria-hidden="true">
        <span className="art-caption">A better everyday.</span>
        <div className="phone">
          <div className="phone-camera" />
          <div className="phone-top">
            <b>9:41</b>
            <span>● ▰</span>
          </div>
          <div className="phone-content">
            <span className="micro-label">MONDAY, A FRESH START</span>
            <h4>Hello, you.</h4>
            <p>Make a little space for yourself.</p>
            <div className="week-strip">
              {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                <span
                  key={index}
                  className={index === 0 ? "selected-day" : undefined}
                >
                  {day}
                  <b>{12 + index}</b>
                </span>
              ))}
            </div>
            <div className="habit-ring">
              <div>
                <b>
                  3<span>/ 5</span>
                </b>
                <small>DAILY HABITS</small>
              </div>
            </div>
            <div className="habit-item">
              <span className="habit-symbol">✦</span>
              <div>
                Morning movement<small>Give yourself 15 minutes</small>
              </div>
              <b>✓</b>
            </div>
            <div className="habit-item">
              <span className="habit-symbol">≈</span>
              <div>
                Stay hydrated<small>A moment to recharge</small>
              </div>
              <b>✓</b>
            </div>
            <div className="habit-item">
              <span className="habit-symbol">☼</span>
              <div>
                Step outside<small>A breath of fresh air</small>
              </div>
              <i />
            </div>
            <div className="phone-nav">
              <b>Today</b>
              <span>Progress</span>
              <span>You</span>
            </div>
          </div>
        </div>
        <span className="art-side-note">
          SIMPLE ROUTINES.
          <br />
          MEANINGFUL PROGRESS.
        </span>
      </div>
    );
  if (kind === "desktop")
    return (
      <div className="project-art art-desktop" aria-hidden="true">
        <div className="desktop-window">
          <div className="window-top">
            <span className="window-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="desktop-titlebar">
              Deskflow / Personal workspace
            </span>
            <span>⌘</span>
          </div>
          <div className="desktop-body">
            <aside>
              <b className="app-brand">
                d<span>deskflow</span>
              </b>
              <span className="micro-label">WORKSPACE</span>
              <p className="mock-active">▦ &nbsp; My projects</p>
              <p>◷ &nbsp; Today</p>
              <p>▤ &nbsp; Notes</p>
              <div className="sidebar-bottom">SM &nbsp; Personal space</div>
            </aside>
            <div className="desktop-main">
              <span className="micro-label">
                A LITTLE CLARITY GOES A LONG WAY
              </span>
              <h4>Room to focus.</h4>
              <div className="board-tabs">
                <b>Board</b>
                <span>List</span>
                <span>Calendar</span>
              </div>
              <div className="board">
                {[
                  [
                    "To do",
                    "Explore new ideas",
                    "A place for the first spark.",
                    "Outline the next steps",
                  ],
                  [
                    "In progress",
                    "Design the experience",
                    "Make every detail count.",
                    "Build something useful",
                  ],
                  [
                    "Done",
                    "Find the direction",
                    "Start with a clear purpose.",
                    "Set up the workspace",
                  ],
                ].map(([label, title, text, second]) => (
                  <div className="board-column" key={label}>
                    <b>
                      {label}
                      <span>2</span>
                    </b>
                    <div className="task">
                      <i />
                      <h5>{title}</h5>
                      <p>{text}</p>
                      <span className="task-tag">Personal project</span>
                    </div>
                    <div className="task">
                      <h5>{second}</h5>
                      <div className="task-checks">
                        ☐ &nbsp; A little progress today
                      </div>
                    </div>
                    <span className="add-task">+ Add a task</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  return (
    <div className="project-art art-web" aria-hidden="true">
      <div className="web-window">
        <div className="window-top">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-address">gather.app / overview</span>
          <span>•••</span>
        </div>
        <div className="web-body">
          <aside>
            <b className="gather-brand">
              gather<span>®</span>
            </b>
            <span className="micro-label">YOUR WORKSPACE</span>
            <p className="mock-active">▦ &nbsp; Overview</p>
            <p>▣ &nbsp; Orders</p>
            <p>▤ &nbsp; Products</p>
            <p>◉ &nbsp; Customers</p>
            <div className="sidebar-bottom">S &nbsp; Steven's store</div>
          </aside>
          <div className="web-main">
            <div className="mock-heading">
              <div>
                <span className="micro-label">LET'S MAKE TODAY COUNT</span>
                <h4>Good morning, Steven.</h4>
              </div>
              <span>This month ⌄</span>
            </div>
            <div className="mock-stats">
              <div>
                <small>Total revenue</small>
                <b>
                  ₱48,250<span>+12.8%</span>
                </b>
              </div>
              <div>
                <small>Orders</small>
                <b>
                  128<span>+8.2%</span>
                </b>
              </div>
              <div>
                <small>Customers</small>
                <b>
                  84<span>+6.4%</span>
                </b>
              </div>
            </div>
            <div className="mock-chart">
              <div>
                <b>Revenue overview</b>
                <span>A good month of growth</span>
              </div>
              <svg viewBox="0 0 500 135" preserveAspectRatio="none">
                <defs>
                  <linearGradient id={chartId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#577cff" stopOpacity=".25" />
                    <stop offset="100%" stopColor="#577cff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 110 C35 112 45 85 75 92 C110 104 120 70 150 78 C180 86 190 50 220 62 C250 74 260 40 290 50 C320 60 335 25 365 35 C395 45 410 15 440 25 C470 35 480 10 500 8 V135 H0Z"
                  fill={`url(#${chartId})`}
                />
                <path
                  d="M0 110 C35 112 45 85 75 92 C110 104 120 70 150 78 C180 86 190 50 220 62 C250 74 260 40 290 50 C320 60 335 25 365 35 C395 45 410 15 440 25 C470 35 480 10 500 8"
                  fill="none"
                  stroke="#577cff"
                  strokeWidth="3"
                />
              </svg>
              <div className="chart-months">
                <span>Week 1</span>
                <span>Week 2</span>
                <span>Week 3</span>
                <span>Week 4</span>
              </div>
            </div>
            <div className="mock-table">
              <b>Recent activity</b>
              <div>
                <span>
                  <i />
                  Order #1048
                </span>
                <span>Completed</span>
                <span>₱1,250.00</span>
              </div>
              <div>
                <span>
                  <i />
                  Order #1047
                </span>
                <span>Completed</span>
                <span>₱850.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
