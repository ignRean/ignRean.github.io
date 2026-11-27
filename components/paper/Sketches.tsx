// Drawings that stand in for a photo where a project has no screenshot.

// MediaPipe's 21 hand landmarks for an open hand: wrist, then four points per finger.
const HAND: [number, number][] = [
  [50, 90], // 0 wrist
  [37, 82], [28, 72], [22, 62], [17, 53], // thumb
  [40, 56], [38, 42], [37, 33], [36, 24], // index
  [50, 54], [50, 38], [50, 28], [50, 18], // middle
  [59, 56], [61, 42], [62, 33], [63, 25], // ring
  [67, 60], [71, 49], [73, 42], [75, 35], // pinky
];

const BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

/** The 21 tracked landmarks of a hand, as H.A.N.D. sees it. */
export function HandSketch() {
  return (
    <svg className="sketch sketch-hand" viewBox="0 0 100 100" role="img" aria-label="Sketch of the 21 hand landmarks MediaPipe tracks">
      <g className="bones">
        {BONES.map(([a, b], i) => (
          <line key={i} x1={HAND[a][0]} y1={HAND[a][1]} x2={HAND[b][0]} y2={HAND[b][1]} />
        ))}
      </g>
      {/* thumb and index tips close together: a pinch, which is a click */}
      <path className="pinch" d="M17 53 Q 26 34 36 24" />
      <g className="joints">
        {HAND.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 4 || i === 8 ? 2.6 : 1.8} />
        ))}
      </g>
    </svg>
  );
}

/** A tiny two-column paper page. */
export function PaperSketch() {
  const col = ["96%", "88%", "92%", "70%", "94%", "84%", "90%", "60%"];
  return (
    <span className="sketch sketch-paper" role="img" aria-label="Sketch of a two-column research paper">
      <span className="paper-page" aria-hidden="true">
        <b className="paper-title">Database Benchmarking: MongoDB vs Oracle</b>
        <span className="paper-authors" />
        <span className="paper-cols">
          {[0, 1].map((c) => (
            <span key={c} className="paper-col">
              {c === 1 && <span className="paper-figure" />}
              {col.slice(0, c === 1 ? 5 : 8).map((w, i) => (
                <i key={i} style={{ width: w }} />
              ))}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
