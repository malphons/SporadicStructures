/**
 * Moonshine - j-invariant coefficients and Monster irrep dimensions
 */
import { MOONSHINE } from '../data.js';

export function createMoonshine(container, decompContainer) {
  const width = 540, height = 320;
  const ACCENT = '#F472B6';
  const margin = { top: 30, right: 30, bottom: 50, left: 80 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const svg = d3.select(container).append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('width', '100%').attr('style', 'max-width:540px');

  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

  // Filter to positive coefficients for log scale
  const data = MOONSHINE.jCoefficients.filter(d => d.c > 0 && d.n >= 0);

  const x = d3.scaleBand()
    .domain(data.map(d => d.n))
    .range([0, innerW]).padding(0.25);

  const y = d3.scaleLog()
    .domain([1, d3.max(data, d => d.c) * 2])
    .range([innerH, 0]);

  // Axes
  g.append('g').attr('transform', `translate(0,${innerH})`)
    .call(d3.axisBottom(x).tickFormat(n => `c(${n})`))
    .selectAll('text').attr('fill', '#8892a4').attr('font-size', '10px');

  g.append('g')
    .call(d3.axisLeft(y).ticks(5, '~s'))
    .selectAll('text').attr('fill', '#8892a4').attr('font-size', '9px');

  g.selectAll('.domain, line').attr('stroke', '#2a3040');

  // Axis labels
  svg.append('text').attr('x', width / 2).attr('y', height - 5)
    .attr('text-anchor', 'middle').attr('fill', '#8892a4').attr('font-size', '11px')
    .text('j-function coefficients c(n)');

  // Bars
  g.selectAll('.bar').data(data).enter()
    .append('rect').attr('class', 'bar')
    .attr('x', d => x(d.n))
    .attr('y', d => y(d.c))
    .attr('width', x.bandwidth())
    .attr('height', d => innerH - y(d.c))
    .attr('fill', ACCENT).attr('fill-opacity', 0.5)
    .attr('rx', 3)
    .on('mouseenter', function (event, d) {
      d3.select(this).attr('fill-opacity', 0.8);
      showDecomp(d.n);
    })
    .on('mouseleave', function () {
      d3.select(this).attr('fill-opacity', 0.5);
    });

  // Value labels on bars
  g.selectAll('.val-label').data(data).enter()
    .append('text').attr('class', 'val-label')
    .attr('x', d => x(d.n) + x.bandwidth() / 2)
    .attr('y', d => y(d.c) - 5)
    .attr('text-anchor', 'middle').attr('fill', '#e8edf5')
    .attr('font-family', 'JetBrains Mono, monospace').attr('font-size', '8px')
    .text(d => d.c.toLocaleString());

  // Title
  svg.append('text').attr('x', margin.left).attr('y', 16)
    .attr('fill', ACCENT).attr('font-size', '12px').attr('font-weight', '600')
    .text('j(τ) = q⁻¹ + 744 + Σ c(n)qⁿ');

  // Decomposition display
  function showDecomp(n) {
    if (!decompContainer) return;
    const dec = MOONSHINE.decompositions.find(d => d.n === n);
    if (dec) {
      decompContainer.innerHTML = `
        <div style="padding:12px;background:rgba(244,114,182,0.08);border-radius:8px;border:1px solid rgba(244,114,182,0.15);">
          <p style="color:${ACCENT};font-weight:600;margin-bottom:6px;">c(${n}) = ${dec.coeff.toLocaleString()}</p>
          <p style="font-family:JetBrains Mono,monospace;font-size:0.85rem;color:#e8edf5;">= ${dec.terms}</p>
          <p style="color:var(--text-dim);font-size:0.8rem;margin-top:4px;">${dec.explanation}</p>
        </div>
      `;
    } else {
      const coeff = MOONSHINE.jCoefficients.find(d => d.n === n);
      decompContainer.innerHTML = `
        <div style="padding:12px;background:rgba(244,114,182,0.08);border-radius:8px;border:1px solid rgba(244,114,182,0.15);">
          <p style="color:${ACCENT};font-weight:600;">c(${n}) = ${coeff ? coeff.c.toLocaleString() : '?'}</p>
          <p style="color:var(--text-dim);font-size:0.8rem;">Each coefficient decomposes as a sum of Monster irrep dimensions.</p>
        </div>
      `;
    }
  }

  // Initial decomposition: the famous 196884 = 196883 + 1
  function renderInitialDecomp() {
    if (!decompContainer) return;
    decompContainer.innerHTML = `
      <div style="padding:12px;background:rgba(244,114,182,0.08);border-radius:8px;border:1px solid rgba(244,114,182,0.15);margin-bottom:12px;">
        <p style="color:${ACCENT};font-weight:600;font-size:1.1rem;margin-bottom:6px;">196884 = 196883 + 1</p>
        <p style="color:#e8edf5;font-size:0.85rem;">McKay's observation (1978): the first non-trivial j-coefficient
        equals the Monster's smallest non-trivial irrep dimension plus 1.</p>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${MOONSHINE.monsterIrreps.map(ir => `
          <div style="padding:8px;background:rgba(244,114,182,0.04);border-radius:6px;border:1px solid rgba(244,114,182,0.1);text-align:center;">
            <div style="color:${ACCENT};font-size:0.75rem;">${ir.label}</div>
            <div style="font-family:JetBrains Mono,monospace;font-size:0.8rem;color:#e8edf5;">${ir.dim.toLocaleString()}</div>
          </div>
        `).join('')}
      </div>
      <p style="color:var(--text-dim);font-size:0.75rem;margin-top:8px;">Hover bars to see decompositions into Monster irreps.</p>
    `;
  }

  renderInitialDecomp();

  return { renderInitialDecomp };
}
