/**
 * SporadicStructures - Sporadic Simple Groups
 * Main application
 */
import { initZooNav } from '../lib/zoo/zoo-nav.js';
import { createSteinerSystem } from './viz/steiner-system.js';
import { createSporadicLandscape } from './viz/sporadic-landscape.js';
import { createMoonshine } from './viz/moonshine.js';

const ACCENT = '#F472B6';
const app = document.getElementById('app');

initZooNav('Sporadic Groups', ACCENT);

// Page intro
const intro = document.createElement('div');
intro.className = 'page-intro';
intro.innerHTML = `
  <span class="symbol">M, B, Co, Fi, J, ...</span>
  <h1>Sporadic Simple Groups</h1>
  <p>The 26 sporadic groups are the finite simple groups that don't fit into any infinite family.
  They range from the Mathieu groups (discovered in 1861) to the Monster (order &sim; 8&times;10<sup>53</sup>).
  Twenty of them are involved in the Monster as subquotients (the "Happy Family"),
  while six are "Pariahs" with no connection to the Monster.</p>
`;
app.appendChild(intro);

// ═══════════════════════════════════════════
// Section 1: Steiner System S(5,8,24)
// ═══════════════════════════════════════════
const sec1 = document.createElement('div');
sec1.className = 'viz-section';
sec1.innerHTML = `
  <div class="viz-section-header">
    <h2>Steiner System S(5,8,24) &amp; Golay Code</h2>
  </div>
  <div class="viz-section-body">
    <div class="viz-main" id="steiner-viz"></div>
    <div class="viz-sidebar" id="steiner-info">
      <h4>The 24 points</h4>
      <p>Click 5 of the 24 points. The Steiner system guarantees a unique octad (block of 8) containing them.</p>
    </div>
  </div>
  <div class="viz-controls-bar">
    <button class="btn btn-sm btn-accent" id="steiner-reset">Reset Selection</button>
    <span style="color:var(--text-dim);font-size:0.75rem;margin-left:auto;">759 octads &middot; M&#x2082;&#x2084; acts 5-transitively</span>
  </div>
`;
app.appendChild(sec1);

const steinerViz = document.getElementById('steiner-viz');
const steinerInfo = document.getElementById('steiner-info');
const steiner = createSteinerSystem(steinerViz, steinerInfo);

document.getElementById('steiner-reset').addEventListener('click', () => steiner.reset());

// ═══════════════════════════════════════════
// Section 2: Sporadic Group Landscape
// ═══════════════════════════════════════════
const sec2 = document.createElement('div');
sec2.className = 'viz-section';
sec2.innerHTML = `
  <div class="viz-section-header">
    <h2>The 26 Sporadic Groups</h2>
  </div>
  <div class="viz-section-body">
    <div class="viz-main" id="landscape-viz"></div>
    <div class="viz-sidebar" id="landscape-detail">
      <h4>Group landscape</h4>
      <p>Click a group to see details and connections. Drag to rearrange.</p>
      <p style="color:var(--text-dim);font-size:0.8rem;">The 20 "Happy Family" groups are involved in the Monster. The 6 Pariahs stand alone.</p>
    </div>
  </div>
  <div class="viz-controls-bar">
    <button class="btn btn-sm" id="landscape-reset">Reset Highlight</button>
    <span style="color:var(--text-dim);font-size:0.75rem;margin-left:auto;">Lines show involvement (subquotient) relations</span>
  </div>
`;
app.appendChild(sec2);

const landscapeViz = document.getElementById('landscape-viz');
const landscapeDetail = document.getElementById('landscape-detail');
const landscape = createSporadicLandscape(landscapeViz, landscapeDetail);

document.getElementById('landscape-reset').addEventListener('click', () => landscape.resetHighlight());

// ═══════════════════════════════════════════
// Section 3: Monstrous Moonshine
// ═══════════════════════════════════════════
const sec3 = document.createElement('div');
sec3.className = 'viz-section';
sec3.innerHTML = `
  <div class="viz-section-header">
    <h2>Monstrous Moonshine</h2>
  </div>
  <div class="viz-section-body" style="flex-direction:column;">
    <div style="display:flex;align-items:flex-start;gap:var(--space-lg);padding:var(--space-lg);flex-wrap:wrap;">
      <div id="moonshine-chart" style="flex:1;min-width:300px;"></div>
      <div id="moonshine-decomp" style="width:280px;"></div>
    </div>
    <div class="viz-sidebar" style="width:100%;border-left:none;border-top:1px solid var(--border-subtle);">
      <h4>The Moonshine Conjecture</h4>
      <p>John Conway and Simon Norton conjectured (1979) that the coefficients of the j-invariant
      are graded dimensions of a natural representation of the Monster group.
      Richard Borcherds proved this in 1992, earning a Fields Medal.</p>
    </div>
  </div>
`;
app.appendChild(sec3);

const moonChart = document.getElementById('moonshine-chart');
const moonDecomp = document.getElementById('moonshine-decomp');
createMoonshine(moonChart, moonDecomp);
