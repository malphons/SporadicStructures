/**
 * Sporadic Group Landscape - Force-directed graph of all 26 sporadics
 */
import { SPORADIC_GROUPS, INVOLVEMENTS } from '../data.js';

export function createSporadicLandscape(container, detailContainer) {
  const width = 600, height = 500;
  const ACCENT = '#F472B6';
  const HAPPY_COLOR = '#F472B6';
  const PARIAH_COLOR = '#EF4444';

  const svg = d3.select(container).append('svg')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('width', '100%').attr('style', 'max-width:600px');

  // Prepare data
  const nodes = SPORADIC_GROUPS.map(g => ({
    ...g,
    radius: getRadius(g),
    color: g.happy ? HAPPY_COLOR : PARIAH_COLOR
  }));

  const nodeMap = {};
  nodes.forEach((n, i) => nodeMap[n.id] = i);

  const links = INVOLVEMENTS.map(([s, t]) => ({
    source: nodeMap[s],
    target: nodeMap[t]
  })).filter(l => l.source !== undefined && l.target !== undefined);

  function getRadius(g) {
    if (g.id === 'M') return 22;
    if (g.id === 'B') return 16;
    if (['Co1', 'Fi24p', 'Fi23'].includes(g.id)) return 12;
    if (g.order > 1e12) return 10;
    if (g.order > 1e6) return 8;
    return 6;
  }

  // Force simulation
  const sim = d3.forceSimulation(nodes)
    .force('link', d3.forceLink(links).distance(50).strength(0.3))
    .force('charge', d3.forceManyBody().strength(-120))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collision', d3.forceCollide().radius(d => d.radius + 4))
    .force('y', d3.forceY(height / 2).strength(0.05));

  // Links
  const linkGroup = svg.append('g');
  const linkElems = linkGroup.selectAll('line').data(links).enter()
    .append('line')
    .attr('stroke', 'rgba(244,114,182,0.15)').attr('stroke-width', 1);

  // Nodes
  const nodeGroup = svg.append('g');
  const nodeElems = nodeGroup.selectAll('g.node').data(nodes).enter()
    .append('g').attr('class', 'node')
    .style('cursor', 'pointer')
    .call(d3.drag()
      .on('start', (e, d) => { if (!e.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
      .on('drag', (e, d) => { d.fx = e.x; d.fy = e.y; })
      .on('end', (e, d) => { if (!e.active) sim.alphaTarget(0); d.fx = null; d.fy = null; })
    )
    .on('click', (e, d) => showDetail(d));

  nodeElems.append('circle')
    .attr('r', d => d.radius)
    .attr('fill', d => d.happy ? 'rgba(244,114,182,0.15)' : 'rgba(239,68,68,0.15)')
    .attr('stroke', d => d.color).attr('stroke-width', 1.5);

  nodeElems.append('text')
    .attr('text-anchor', 'middle').attr('dominant-baseline', 'middle')
    .attr('fill', d => d.color)
    .attr('font-family', 'JetBrains Mono, monospace')
    .attr('font-size', d => d.radius > 14 ? '10px' : d.radius > 8 ? '8px' : '7px')
    .attr('pointer-events', 'none')
    .text(d => d.name);

  // Legend
  const legend = svg.append('g').attr('transform', `translate(${width - 140}, 20)`);
  legend.append('circle').attr('cx', 0).attr('cy', 0).attr('r', 6)
    .attr('fill', 'rgba(244,114,182,0.15)').attr('stroke', HAPPY_COLOR).attr('stroke-width', 1.5);
  legend.append('text').attr('x', 12).attr('y', 4)
    .attr('fill', '#8892a4').attr('font-size', '10px').text('Happy Family (20)');
  legend.append('circle').attr('cx', 0).attr('cy', 20).attr('r', 6)
    .attr('fill', 'rgba(239,68,68,0.15)').attr('stroke', PARIAH_COLOR).attr('stroke-width', 1.5);
  legend.append('text').attr('x', 12).attr('y', 24)
    .attr('fill', '#8892a4').attr('font-size', '10px').text('Pariahs (6)');

  sim.on('tick', () => {
    linkElems
      .attr('x1', d => d.source.x).attr('y1', d => d.source.y)
      .attr('x2', d => d.target.x).attr('y2', d => d.target.y);
    nodeElems.attr('transform', d => `translate(${d.x},${d.y})`);
  });

  function showDetail(g) {
    if (!detailContainer) return;
    detailContainer.innerHTML = `
      <h4 style="color:${g.color};margin-bottom:8px;">${g.name}</h4>
      <p><strong>Order:</strong> <span style="font-family:JetBrains Mono,monospace;font-size:0.8rem;">${g.orderStr}</span></p>
      <p><strong>Discovered:</strong> ${g.year} by ${g.discoverer}</p>
      <p><strong>Family:</strong> ${g.happy ? 'Happy Family' : 'Pariah'}</p>
      ${g.id === 'M' ? '<p style="color:var(--text-dim);font-size:0.8rem;">The Monster has ~8&times;10&sup5;&sup3; elements and 194 conjugacy classes.</p>' : ''}
      ${g.id === 'M24' ? '<p style="color:var(--text-dim);font-size:0.8rem;">Automorphism group of the Steiner system S(5,8,24) and the extended binary Golay code.</p>' : ''}
    `;

    // Highlight connections
    nodeElems.select('circle')
      .attr('stroke-width', d => {
        if (d.id === g.id) return 3;
        if (links.some(l =>
          (l.source.id === g.id && l.target.id === d.id) ||
          (l.target.id === g.id && l.source.id === d.id)
        )) return 2.5;
        return 1.5;
      })
      .attr('stroke-opacity', d => {
        if (d.id === g.id) return 1;
        if (links.some(l =>
          (l.source.id === g.id && l.target.id === d.id) ||
          (l.target.id === g.id && l.source.id === d.id)
        )) return 1;
        return 0.4;
      });

    linkElems
      .attr('stroke-opacity', l =>
        (l.source.id === g.id || l.target.id === g.id) ? 0.5 : 0.08
      )
      .attr('stroke-width', l =>
        (l.source.id === g.id || l.target.id === g.id) ? 2 : 1
      );
  }

  function resetHighlight() {
    nodeElems.select('circle').attr('stroke-width', 1.5).attr('stroke-opacity', 1);
    linkElems.attr('stroke-opacity', 0.15).attr('stroke-width', 1);
    if (detailContainer) {
      detailContainer.innerHTML = '<p>Click a group to see details and connections. Drag to rearrange.</p>' +
        '<p style="color:var(--text-dim);font-size:0.8rem;">The 20 "Happy Family" groups are involved in the Monster. The 6 Pariahs stand alone.</p>';
    }
  }

  resetHighlight();

  return {
    resetHighlight,
    destroy() { sim.stop(); }
  };
}
