'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Box, Typography, Paper } from '@mui/material';
import { DepartmentStats } from '@/types';

interface DepartmentPieChartProps {
  data: DepartmentStats[];
  title: string;
}

export const DepartmentPieChart: React.FC<DepartmentPieChartProps> = ({ data, title }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    // Clear previous content
    d3.select(svgRef.current).selectAll('*').remove();

    const width = 400;
    const height = 400;
    const radius = Math.min(width, height) / 2 - 40;

    const svg = d3
      .select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`);

    // Color scale
    const color = d3
      .scaleOrdinal()
      .domain(data.map(d => d.department))
      .range(['#1976d2', '#9c27b0', '#f44336', '#4caf50', '#ff9800', '#2196f3']);

    // Pie layout
    const pie = d3
      .pie<DepartmentStats>()
      .value(d => d.patients)
      .sort(null);

    // Arc generator
    const arc = d3
      .arc<d3.PieArcDatum<DepartmentStats>>()
      .innerRadius(radius * 0.6)
      .outerRadius(radius);

    const outerArc = d3
      .arc<d3.PieArcDatum<DepartmentStats>>()
      .innerRadius(radius * 0.7)
      .outerRadius(radius * 0.7);

    // Create arcs
    const arcs = svg
      .selectAll('.arc')
      .data(pie(data))
      .enter()
      .append('g')
      .attr('class', 'arc');

    // Add paths
    arcs
      .append('path')
      .attr('d', arc)
      .attr('fill', d => color(d.data.department) as string)
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseover', function (event, d) {
        const hoverArc = d3
          .arc<d3.PieArcDatum<DepartmentStats>>()
          .innerRadius(radius * 0.6)
          .outerRadius(radius * 1.05);

        d3.select(this)
          .transition()
          .duration(200)
          .attr('d', (datum) => hoverArc(datum as d3.PieArcDatum<DepartmentStats>) || '');

        // Show center text
        svg.select('.center-text').text(d.data.department);
        svg.select('.center-value').text(`${d.data.patients} patients`);
      })
      .on('mouseout', function () {
        d3.select(this)
          .transition()
          .duration(200)
          .attr('d', (datum) => arc(datum as d3.PieArcDatum<DepartmentStats>) || '');

        // Reset center text
        svg.select('.center-text').text('Total');
        svg
          .select('.center-value')
          .text(`${data.reduce((sum, d) => sum + d.patients, 0)} patients`);
      })
      .transition()
      .duration(800)
      .attrTween('d', function (d) {
        const interpolate = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
        return function (t) {
          return arc(interpolate(t)) || '';
        };
      });

    // Add polylines
    arcs
      .append('polyline')
      .attr('stroke', '#666')
      .attr('stroke-width', 1)
      .attr('fill', 'none')
      .attr('opacity', 0)
      .attr('points', function (d) {
        const posA = arc.centroid(d);
        const posB = outerArc.centroid(d);
        const posC = outerArc.centroid(d);
        const midangle = d.startAngle + (d.endAngle - d.startAngle) / 2;
        posC[0] = (radius * 0.8) * (midangle < Math.PI ? 1 : -1);
        return [posA, posB, posC].map(p => p.join(',')).join(' ');
      })
      .transition()
      .delay(800)
      .duration(400)
      .attr('opacity', 0.7);

    // Add labels
    arcs
      .append('text')
      .attr('transform', function (d) {
        const pos = outerArc.centroid(d);
        const midangle = d.startAngle + (d.endAngle - d.startAngle) / 2;
        pos[0] = (radius * 0.85) * (midangle < Math.PI ? 1 : -1);
        return `translate(${pos})`;
      })
      .style('text-anchor', function (d) {
        const midangle = d.startAngle + (d.endAngle - d.startAngle) / 2;
        return midangle < Math.PI ? 'start' : 'end';
      })
      .attr('fill', '#666')
      .style('font-size', '12px')
      .attr('opacity', 0)
      .text(d => d.data.department)
      .transition()
      .delay(1000)
      .duration(400)
      .attr('opacity', 1);

    // Add center text
    svg
      .append('text')
      .attr('class', 'center-text')
      .attr('text-anchor', 'middle')
      .attr('y', -10)
      .attr('fill', '#666')
      .style('font-size', '16px')
      .style('font-weight', 'bold')
      .text('Total');

    svg
      .append('text')
      .attr('class', 'center-value')
      .attr('text-anchor', 'middle')
      .attr('y', 15)
      .attr('fill', '#1976d2')
      .style('font-size', '24px')
      .style('font-weight', 'bold')
      .text(`${data.reduce((sum, d) => sum + d.patients, 0)} patients`);
  }, [data]);

  return (
    <Paper elevation={0} sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        {title}
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <svg ref={svgRef} />
      </Box>
    </Paper>
  );
};
