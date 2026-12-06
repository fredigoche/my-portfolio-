export function HeroIllustration() {
  return (
    <div
      className="hero-visual"
      role="img"
      aria-label="Abstract artificial intelligence and software engineering illustration"
    >
      <div className="ai-visual">
        <div className="visual-orbit orbit-outer" />
        <div className="visual-orbit orbit-inner" />
        <svg
          className="ai-network"
          viewBox="0 0 440 440"
          fill="none"
          aria-hidden="true"
        >
          <path
            className="network-line"
            d="M220 70 115 132l-14 120 90 104 122-30 39-112-70-110-62-34Z"
          />
          <path
            className="network-line"
            d="m115 132 95 92 112-80m-112 80-19 132m19-132 122 60m-122-60L101 252m109-28 62-110m-62 110 70 152"
          />
          <circle className="network-node node-large" cx="220" cy="70" r="13" />
          <circle className="network-node" cx="115" cy="132" r="9" />
          <circle className="network-node" cx="101" cy="252" r="11" />
          <circle className="network-node node-core" cx="210" cy="224" r="21" />
          <circle className="network-node" cx="272" cy="114" r="9" />
          <circle className="network-node" cx="322" cy="144" r="12" />
          <circle className="network-node" cx="313" cy="256" r="9" />
          <circle className="network-node" cx="291" cy="326" r="13" />
          <circle className="network-node" cx="191" cy="356" r="9" />
        </svg>
        <div className="ai-label label-top">
          <span className="label-pulse" />
          Intelligent systems
        </div>
        <div className="code-card">
          <div className="code-card-top">
            <span />
            <span />
            <span />
            <small>build_ideas.py</small>
          </div>
          <pre>
            <code>
              <i>def</i> solve(problem):{"\n"}
              {"  "}idea = <b>think</b>(problem){"\n"}
              {"  "}solution = <b>build</b>(idea){"\n"}
              {"  "}
              <i>return</i> impact(solution)
            </code>
          </pre>
        </div>
        <div className="ai-label label-bottom">
          <span className="label-icon">&lt;/&gt;</span>
          <span>
            <small>From concept</small>
            <strong>to real-world impact</strong>
          </span>
        </div>
        <div className="visual-caption">
          <span />
          AI · Software · Solutions
        </div>
      </div>
    </div>
  );
}
