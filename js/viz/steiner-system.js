/**
 * Steiner System S(5,8,24) & Golay Code
 * Click 5 of 24 points to find the unique octad containing them
 */
import { generateOctads, findOctadsContaining, getGolayGenerator } from '../data.js';

export function createSteinerSystem(container, infoContainer) {
  const width = 520, height = 520;
  const ACCENT = '#F472B6';
  const cx = width / 2, cy = height / 2, R = 210;

  let octads = null;
  let selected = [];
  let highlightedOctad = null;

  const svg = d3.select(container).append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('width', '100%').attr('style', 'max-width:520px');

  // Background circle
  svg.append('circle').attr('cx', cx).attr('cy', cy).attr('r', R + 15)
    .attr('fill', 'none').attr('stroke', 'rgba(244,114,182,0.1)').attr('stroke-width', 1);

  // Generate point positions on circle
  const points = [];
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * 2 * Math.PI - Math.PI / 2;
    points.push({ x: cx + R * Math.cos(angle), y: cy + R * Math.sin(angle), idx: i });
  }

  // Octad highlight group (behind points)
  const octadGroup = svg.append('g');

  // Point circles
  const pointGroup = svg.append('g');
  const circles = pointGroup.selectAll('g.point').data(points).enter()
    .append('g').attr('class', 'point')
    .style('cursor', 'pointer')
    .on('click', (event, d) => togglePoint(d.idx));

  circles.append('circle')
    .attr('cx', d => d.x).attr('cy', d => d.y).attr('r', 12)
    .attr('fill', 'rgba(244,114,182,0.1)')
    .attr('stroke', 'rgba(244,114,182,0.4)').attr('stroke-width', 1.5);

  circles.append('text')
    .attr('x', d => d.x).attr('y', d => d.y + 1)
    .attr('text-anchor', 'middle').attr('dominant-baseline', 'middle')
    .attr('fill', '#8892a4').attr('font-family', 'JetBrains Mono, monospace')
    .attr('font-size', '9px').attr('pointer-events', 'none')
    .text(d => d.idx);

  // Status text
  const statusText = svg.append('text')
    .attr('x', cx).attr('y', cy - 10)
    .attr('text-anchor', 'middle').attr('fill', '#8892a4')
    .attr('font-family', 'JetBrains Mono, monospace').attr('font-size', '12px');

  const statusText2 = svg.append('text')
    .attr('x', cx).attr('y', cy + 10)
    .attr('text-anchor', 'middle').attr('fill', ACCENT)
    .attr('font-family', 'JetBrains Mono, monospace').attr('font-size', '11px');

  statusText.text('Select 5 points');
  statusText2.text('to find the unique octad');

  // Lazy-generate octads
  function ensureOctads() {
    if (!octads) {
      statusText.text('Generating 759 octads...');
      setTimeout(() => {
        octads = generateOctads();
        statusText.text(`${octads.length} octads generated`);
        setTimeout(() => {
          statusText.text('Select 5 points');
          statusText2.text('to find the unique octad');
        }, 1000);
      }, 50);
    }
  }

  function togglePoint(idx) {
    ensureOctads();
    if (!octads) return;

    const si = selected.indexOf(idx);
    if (si >= 0) {
      selected.splice(si, 1);
    } else {
      if (selected.length >= 5) return;
      selected.push(idx);
    }

    highlightedOctad = null;
    if (selected.length === 5) {
      const matching = findOctadsContaining(octads, selected);
      if (matching.length === 1) {
        highlightedOctad = matching[0];
        statusText.text('Unique octad found!');
        statusText2.text(`{${highlightedOctad.join(', ')}}`);
      } else {
        statusText.text(`${matching.length} octads contain these 5`);
        statusText2.text('(exactly 1 expected by S(5,8,24))');
      }
    } else {
      statusText.text(`${selected.length}/5 points selected`);
      statusText2.text(selected.length > 0 ? `{${selected.join(', ')}}` : 'to find the unique octad');
    }

    updateDisplay();
    updateInfo();
  }

  function updateDisplay() {
    const octSet = highlightedOctad ? new Set(highlightedOctad) : new Set();
    const selSet = new Set(selected);

    circles.select('circle')
      .attr('fill', d => {
        if (selSet.has(d.idx)) return 'rgba(244,114,182,0.5)';
        if (octSet.has(d.idx)) return 'rgba(244,114,182,0.25)';
        return 'rgba(244,114,182,0.05)';
      })
      .attr('stroke', d => {
        if (selSet.has(d.idx)) return ACCENT;
        if (octSet.has(d.idx)) return 'rgba(244,114,182,0.7)';
        return 'rgba(244,114,182,0.3)';
      })
      .attr('stroke-width', d => selSet.has(d.idx) ? 2.5 : 1.5)
      .attr('r', d => selSet.has(d.idx) ? 14 : (octSet.has(d.idx) ? 13 : 12));

    circles.select('text')
      .attr('fill', d => {
        if (selSet.has(d.idx) || octSet.has(d.idx)) return '#e8edf5';
        return '#8892a4';
      });

    // Draw octad edges
    octadGroup.selectAll('*').remove();
    if (highlightedOctad) {
      for (let i = 0; i < highlightedOctad.length; i++) {
        for (let j = i + 1; j < highlightedOctad.length; j++) {
          const a = points[highlightedOctad[i]], b = points[highlightedOctad[j]];
          octadGroup.append('line')
            .attr('x1', a.x).attr('y1', a.y).attr('x2', b.x).attr('y2', b.y)
            .attr('stroke', ACCENT).attr('stroke-opacity', 0.08).attr('stroke-width', 1);
        }
      }
    }
  }

  function updateInfo() {
    if (!infoContainer) return;
    let html = '';
    if (highlightedOctad) {
      html = `<p style="color:${ACCENT};font-weight:600;">Octad found</p>`;
      html += `<p>The Steiner system S(5,8,24) guarantees that any 5 of the 24 points determine a unique block (octad) of 8 points containing them.</p>`;
      html += `<p style="color:var(--text-dim);font-size:0.8rem;">Total octads: 759 = C(24,5)/C(8,5) = 42504/56</p>`;
    } else {
      html = `<p>Click 5 of the 24 points arranged on the circle. The system will find the unique octad containing all 5.</p>`;
      html += `<p style="color:var(--text-dim);font-size:0.8rem;">M₂₄ is the automorphism group of this Steiner system — it acts 5-transitively on the 24 points.</p>`;
    }
    infoContainer.innerHTML = html;
  }

  function reset() {
    selected = [];
    highlightedOctad = null;
    statusText.text('Select 5 points');
    statusText2.text('to find the unique octad');
    updateDisplay();
    updateInfo();
  }

  // Initialize octads on first load
  setTimeout(ensureOctads, 500);
  updateInfo();

  return { reset };
}
