import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface CausalDiagramProps {
  elements: string[];
  links: Array<{ source: string; target: string; type: string }>;
}

const CausalDiagram: React.FC<CausalDiagramProps> = ({ elements, links }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || elements.length === 0) return;

    const width = 500;
    const height = 400;

    // Create nodes from elements
    const nodes = elements.map((element, idx) => ({
      id: element,
      x: 100 + (idx % 2) * 300,
      y: 100 + Math.floor(idx / 2) * 120
    }));

    // Create links
    const graphLinks = links.map(link => ({
      source: nodes.find(n => n.id === link.source),
      target: nodes.find(n => n.id === link.target),
      type: link.type
    })).filter(l => l.source && l.target);

    // Clear previous content
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .style('border', '1px solid #ddd');

    // Add arrows
    svg.append('defs').append('marker')
      .attr('id', 'arrowhead')
      .attr('markerWidth', 10)
      .attr('markerHeight', 10)
      .attr('refX', 20)
      .attr('refY', 3)
      .attr('orient', 'auto')
      .append('polygon')
      .attr('points', '0 0, 10 3, 0 6')
      .attr('fill', '#4CAF50');

    // Draw links
    svg.selectAll('line')
      .data(graphLinks)
      .enter()
      .append('line')
      .attr('x1', (d: any) => d.source?.x || 0)
      .attr('y1', (d: any) => d.source?.y || 0)
      .attr('x2', (d: any) => d.target?.x || 0)
      .attr('y2', (d: any) => d.target?.y || 0)
      .attr('stroke', (d: any) => d.type === 'decreases' ? '#FF6B6B' : '#4CAF50')
      .attr('stroke-width', 2)
      .attr('marker-end', 'url(#arrowhead)')
      .attr('stroke-dasharray', (d: any) => d.type === 'delays' ? '5,5' : '0');

    // Draw nodes
    svg.selectAll('circle')
      .data(nodes)
      .enter()
      .append('circle')
      .attr('cx', (d: any) => d.x)
      .attr('cy', (d: any) => d.y)
      .attr('r', 30)
      .attr('fill', '#87CEEB')
      .attr('stroke', '#333')
      .attr('stroke-width', 2);

    // Add labels
    svg.selectAll('text')
      .data(nodes)
      .enter()
      .append('text')
      .attr('x', (d: any) => d.x)
      .attr('y', (d: any) => d.y)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('font-size', '12px')
      .attr('font-weight', 'bold')
      .text((d: any) => d.id)
      .style('pointer-events', 'none');

  }, [elements, links]);

  return (
    <div className="diagram-container">
      <h3>Causal Diagram</h3>
      <svg ref={svgRef} className="causal-diagram"></svg>
      <div className="diagram-legend">
        <div className="legend-item">
          <span className="line green">→</span> Increases
        </div>
        <div className="legend-item">
          <span className="line red">→</span> Decreases
        </div>
        <div className="legend-item">
          <span className="line dashed">- - →</span> With Delay
        </div>
      </div>
    </div>
  );
};

export default CausalDiagram;