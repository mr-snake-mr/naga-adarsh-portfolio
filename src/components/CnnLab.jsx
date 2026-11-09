import { useEffect, useMemo, useRef, useState } from 'react';
import { Net, demoData } from './net';
import { PosterHead } from './ui';

const CFG = {
  underfit: { label: 'too small (2)', hidden: 2, seed: 1, drop: 0, target: 10000, blurb: '2 neurons. Too few to learn the pattern, so it stays bad.' },
  balanced: { label: 'balanced (8)', hidden: 8, seed: 3, drop: 0.25, target: 10000, blurb: '8 neurons with light dropout. This is the setup that usually works.' },
  overfit: { label: 'too big (12)', hidden: 12, seed: 1, drop: 0, target: 14000, blurb: '12 neurons and no dropout. Enough capacity to memorise the noise.' },
  fix: { label: 'same + dropout', hidden: 12, seed: 1, drop: 0.4, target: 14000, blurb: 'The same 12 neurons with dropout on. This is the usual fix.' },
};

const CHUNK = 2000;
const { train, val } = demoData();

function verdictFor(steps, tr, va) {
  if (steps === 0) return { label: 'not trained yet', cls: 'idle', why: 'Press run and the boundary will appear.' };
  if (steps < 6000) return { label: 'still learning', cls: 'idle', why: 'Not trained enough yet. Let it finish, or keep pressing +2,000.' };
  const gap = tr - va;
  if (tr >= 0.9 && gap >= 0.06) return { label: 'overfitting', cls: 'fire', why: 'The training score looks good but new data does worse. It memorised the noise.' };
  if (tr < 0.9 && va <= 0.88) return { label: 'underfitting', cls: 'wind', why: 'It cannot even fit the training data. The network is too small for this problem.' };
  if (va >= tr - 0.04 && tr >= 0.85) return { label: 'healthy fit', cls: 'light', why: 'Training and new-data scores match. It learned the pattern.' };
  return { label: 'still learning', cls: 'idle', why: 'Not quite there yet. Run the full experiment again.' };
}

export default function CnnLab() {
  const [cfgKey, setCfgKey] = useState('balanced');
  const [showExplain, setShowExplain] = useState(false);
  const cfg = CFG[cfgKey];
  const [manual, setManual] = useState(() => Array(CFG.balanced.hidden).fill(true));
  const [steps, setSteps] = useState(0);
  const [busy, setBusy] = useState(false);
  const [, setTick] = useState(0);
  const netRef = useRef(null);
  const canvasRef = useRef(null);
  if (!netRef.current) netRef.current = new Net(CFG.balanced.hidden, CFG.balanced.seed);

  useEffect(() => {
    netRef.current = new Net(cfg.hidden, cfg.seed);
    setManual(Array(cfg.hidden).fill(true));
    setSteps(0);
    setTick((t) => t + 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cfgKey]);

  const mask = useMemo(() => manual.map((on) => on), [manual]);

  const stats = useMemo(() => {
    const n = netRef.current;
    if (!n) return { tr: 0, va: 0 };
    return { tr: n.accuracy(train, manual.map((on) => on)), va: n.accuracy(val, manual.map((on) => on)) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manual, steps, cfgKey]);

  const verdict = verdictFor(steps, stats.tr, stats.va);

  async function runToTarget() {
    if (busy) return;
    const n = netRef.current;
    if (!n) return;
    const drop = cfg.drop;
    const off = manual.map((on) => on);
    const target = cfg.target;
    setBusy(true);
    let cur = steps;
    while (cur < target) {
      const add = Math.min(CHUNK, target - cur);
      n.train(train, add, drop, off);
      cur += add;
      setSteps(cur);
      // yield so the numbers tick up live
      await new Promise((r) => setTimeout(r, 0));
    }
    setBusy(false);
  }

  async function addSteps() {
    if (busy) return;
    const n = netRef.current;
    if (!n) return;
    const off = manual.map((on) => on);
    setBusy(true);
    n.train(train, CHUNK, cfg.drop, off);
    setSteps((s) => s + CHUNK);
    setBusy(false);
  }

  function resetWeights() {
    if (busy) return;
    netRef.current = new Net(cfg.hidden, cfg.seed);
    setManual(Array(cfg.hidden).fill(true));
    setSteps(0);
    setTick((t) => t + 1);
  }

  function toggleNode(i) {
    if (busy) return;
    setManual((prev) => prev.map((on, idx) => (idx === i ? !on : on)));
  }

  // decision map — drawn once from the chapter's own tokens
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;
    const S = 460;

    function draw() {
      // Read the CHAPTER's tokens, not the root's, so re-inking the lab moves
      // the plot with it.
      const host = canvas.closest('.section') || document.documentElement;
      const css = getComputedStyle(host);
      const tkn = (name, fallback) => (css.getPropertyValue(name) || '').trim() || fallback;
      const hexA = (hex, a) => {
        const h = hex.replace('#', '');
        const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
        const num = parseInt(n, 16);
        return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${a})`;
      };
      // the canvas is a printed plate: always paper, even inside the ink chapter
      const bg = tkn('--plate', '#F4EDE1');
      const line = tkn('--ink', '#14110F');
      const dot1 = tkn('--nn-class1', '#FF2E88');
      const dot0 = tkn('--nn-class0', '#1F2BD6');
      const wrong = tkn('--nn-error', '#D7192B');
      // The zone is class 1's own colour at low alpha over the plate, so it can
      // only ever read as "the network says class 1".
      const zone = hexA(dot1, 0.22);
      ctx.clearRect(0, 0, S, S);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, S, S);
      const pad = 12;
      const toPx = (v) => pad + ((v + 1.08) / 2.16) * (S - pad * 2);
      // Before the first step the weights are random, so a painted zone would be
      // a meaningless colour wash. Keep the plate blank until training starts.
      if (steps > 0) {
        ctx.fillStyle = zone;
        const st = 10;
        for (let px = 0; px < S; px += st) {
          for (let py = 0; py < S; py += st) {
            const x = ((px - pad) / (S - pad * 2)) * 2.16 - 1.08;
            const y = ((py - pad) / (S - pad * 2)) * 2.16 - 1.08;
            const p = netRef.current ? netRef.current.predict(x, y, mask) : 0.5;
            if (p > 0.5) ctx.fillRect(px, py, st, st);
          }
        }
      }
      const n = netRef.current;
      for (const d of train) {
        const x = toPx(d.x);
        const y = toPx(d.y);
        const p = n ? n.predict(d.x, d.y, mask) : 0.5;
        const wrongPred = (p > 0.5 ? 1 : 0) !== d.yb;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fillStyle = d.yb === 1 ? dot1 : dot0;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = line;
        ctx.stroke();
        if (wrongPred) {
          ctx.strokeStyle = wrong;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x - 9, y - 9); ctx.lineTo(x + 9, y + 9);
          ctx.moveTo(x + 9, y - 9); ctx.lineTo(x - 9, y + 9);
          ctx.stroke();
        }
      }
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = line;
      ctx.strokeRect(1, 1, S - 2, S - 2);
    }

    canvas.width = S;
    canvas.height = S;
    draw();
  }, [manual, steps, cfgKey, mask]);

  // network geometry
  const h = cfg.hidden;
  const cols = h <= 6 ? 1 : 2;
  const rows = Math.ceil(h / cols);
  const W = 240;
  const xIn = 34;
  const xHid1 = 108;
  const xHid2 = 156;
  const xOut = 222;
  const yTop = 92;
  const stepY = 36;
  const H = yTop + rows * stepY + 46;
  const yMid = yTop + ((rows - 1) * stepY) / 2;
  const nodes = [];
  for (let i = 0; i < h; i++) {
    const col = i < rows ? 0 : 1;
    const r = i < rows ? i : i - rows;
    nodes.push({ i, col, x: col === 0 ? xHid1 : xHid2, y: yTop + r * stepY, on: manual[i] !== false });
  }

  return (
    <section className="section section--lab" id="lab" data-component="dropout-lab" aria-labelledby="lab-title">
      <div className="wrap">
        <PosterHead
          id="lab-title"
          num="03"
          kicker="the lab, running live"
          title="train a tiny neural net"
          note="A small neural network, like the one in the freshness project, learning to separate two classes. Pick a setup, press run, and watch it train in the browser."
          tone="paper"
        />

        <div className="lab">
          <div className="lab-bar">
            <div className="lab-presets" role="group" aria-label="experiments">
              {Object.entries(CFG).map(([key, c]) => (
                <button
                  key={key}
                  type="button"
                  className={`tab${cfgKey === key ? ' is-on' : ''}`}
                  onClick={() => setCfgKey(key)}
                  disabled={busy}
                  aria-pressed={cfgKey === key}
                >
                  {c.label}
                </button>
              ))}
            </div>
            <p className="lab-blurb">{cfg.blurb}</p>
          </div>

          <div className={`lab-notes${showExplain ? ' is-open' : ''}`} data-component="nn-explain">
            <button
              type="button"
              className="lab-notes-t"
              aria-expanded={showExplain}
              onClick={() => setShowExplain((v) => !v)}
            >
              <span>what am i looking at?</span>
              <span aria-hidden="true">{showExplain ? '▾' : '▸'}</span>
            </button>
            <ol>
              <li><b>two kinds of dots</b>: the two classes. Think fresh fruit and spoiled fruit.</li>
              <li><b>the shaded zone</b>: where the network thinks class 1 is.</li>
              <li><b>training score</b>: how well it remembers the examples it trained on.</li>
              <li><b>new-data score</b>: how it does on fruit it has never seen. This is the one that matters.</li>
              <li><b>the lit circles</b>: its hidden neurons. Click one to switch it off and it has to learn with less.</li>
            </ol>
          </div>

          <div className="lab-stage">
            <div className="panel panel--net">
              <p className="panel-label">
                the network
                <span aria-hidden="true">hidden layer</span>
              </p>
              <div className="net-svg">
                <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Network diagram, hidden neurons are buttons">
                  {nodes.map((nd) => (
                    <g key={nd.i} className="nn-wire" opacity="0.55">
                      <line x1={xIn} y1={yMid - 20} x2={nd.x} y2={nd.y} />
                      <line x1={xIn} y1={yMid + 20} x2={nd.x} y2={nd.y} />
                      <line x1={nd.x} y1={nd.y} x2={xOut} y2={yMid} />
                    </g>
                  ))}
                  <circle className="nn-node" cx={xIn} cy={yMid - 20} r="13" style={{ fill: 'var(--nn-in)' }} />
                  <circle className="nn-node" cx={xIn} cy={yMid + 20} r="13" style={{ fill: 'var(--nn-in)' }} />
                  <text x={xIn} y={yMid - 20 + 5} textAnchor="middle" fontSize="12" className="nn-lbl">x</text>
                  <text x={xIn} y={yMid + 20 + 5} textAnchor="middle" fontSize="12" className="nn-lbl">y</text>
                  <circle className="nn-node" cx={xOut} cy={yMid} r="13" style={{ fill: 'var(--nn-out)' }} />
                  <text x={xOut} y={yMid + 5} textAnchor="middle" fontSize="11" className="nn-lbl">0/1</text>
                  {nodes.map((nd) => (
                    <g
                      key={nd.i}
                      role="button"
                      tabIndex={0}
                      aria-pressed={nd.on}
                      aria-label={`neuron ${nd.i + 1}, click to ${nd.on ? 'switch it off' : 'switch it back on'}`}
                      onClick={() => toggleNode(nd.i)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleNode(nd.i); } }}
                      style={{ cursor: busy ? 'default' : 'pointer' }}
                    >
                      <circle
                        className="nn-node"
                        cx={nd.x} cy={nd.y} r="13"
                        style={{ fill: nd.on ? 'var(--nn-node)' : 'var(--sunk)' }}
                        strokeDasharray={nd.on ? '0' : '3 2'}
                        opacity={nd.on ? 1 : 0.7}
                      />
                      {!nd.on && <text x={nd.x} y={nd.y + 5} textAnchor="middle" fontSize="13" className="nn-x">×</text>}
                    </g>
                  ))}
                </svg>
              </div>
              <p className="panel-cap">{h} lit neurons. Click one to switch it off.</p>
            </div>

            <div className="panel panel--map">
              <p className="panel-label">
                decision map
                <span aria-hidden="true">input space</span>
              </p>
              <div className="map-wrap">
                <canvas ref={canvasRef} className="nn-canvas" role="img" aria-label="Decision map of the trained network" />
              </div>
              <ul className="legend">
                <li><i className="lg lg--one" />class 1</li>
                <li><i className="lg lg--zero" />class 0</li>
                <li><i className="lg lg--x" />got it wrong</li>
                <li><i className="lg lg--zone" />network says class 1</li>
              </ul>
            </div>

            <div className="panel panel--side">
              <div className="metrics">
                <div className="metric">
                  <span className="metric-cap">steps taken</span>
                  <span className="metric-val">{steps.toLocaleString()}<i>steps</i></span>
                </div>
                <div className="metric">
                  <span className="metric-cap">training data score</span>
                  <span className="metric-val">{steps ? `${Math.round(stats.tr * 100)}%` : '–'}</span>
                </div>
                <div className="metric">
                  <span className="metric-cap">new data score</span>
                  <span className="metric-val">{steps ? `${Math.round(stats.va * 100)}%` : '–'}</span>
                </div>
              </div>

              <div className="lab-actions">
                <button type="button" className="btn btn--acid" onClick={runToTarget} disabled={busy}>
                  {busy ? 'training…' : 'run training'}
                </button>
                <button type="button" className="btn btn--ghost" onClick={addSteps} disabled={busy}>
                  +2,000
                </button>
                <button type="button" className="btn btn--ghost" onClick={resetWeights} disabled={busy}>
                  reset
                </button>
              </div>

              <div className={`verdict verdict--${verdict.cls}`} role="status">
                <span className="verdict-name">{verdict.label}</span>
                <span className="verdict-why">{verdict.why}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


