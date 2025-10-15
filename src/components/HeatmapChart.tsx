'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Box, Typography, Paper } from '@mui/material';
import { HourlyStats } from '@/types/extended';

interface HeatmapChartProps {
  data: HourlyStats[];
  title: string;
}

export const HeatmapChart: React.FC<HeatmapChartProps> = ({ data, title }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    // Clear previous content
    d3.select(svgRef.current).selectAll('*').remove();

    const margin = { top: 60, right: 50, bottom: 60, left: 80 };
    const width = 900 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const svg = d3
      .select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Get unique days and hours
    const days = Array.from(new Set(data.map(d => d.date))).sort();
    const hours = Array.from(new Set(data.map(d => d.hour))).sort((a, b) => a - b);

    const cellWidth = width / hours.length;
    const cellHeight = height / days.length;

    // Create scales
    const xScale = d3.scaleBand().domain(hours.map(String)).range([0, width]).padding(0.05);
    const yScale = d3.scaleBand().domain(days).range([0, height]).padding(0.05);

    // Color scale
    const maxValue = d3.max(data, d => d.admissions + d.emergencies) || 0;
    const colorScale = d3
      .scaleSequential()
      .domain([0, maxValue])
      .interpolator(d3.interpolateYlOrRd);

    // Create tooltip
    const tooltip = d3
      .select('body')
      .append('div')
      .attr('class', 'heatmap-tooltip')
      .style('position', 'absolute')
      .style('visibility', 'hidden')
      .style('background-color', 'rgba(0,0,0,0.8)')
      .style('color', '#fff')
      .style('padding', '10px')
      .style('border-radius', '4px')
      .style('font-size', '12px')
      .style('pointer-events', 'none')
      .style('z-index', '1000');

    // Create heatmap cells
    svg
      .selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', d => xScale(String(d.hour)) || 0)
      .attr('y', d => yScale(d.date) || 0)
      .attr('width', xScale.bandwidth())
      .attr('height', yScale.bandwidth())
      .attr('fill', d => colorScale(d.admissions + d.emergencies))
      .attr('stroke', '#fff')
      .attr('stroke-width', 1)
      .attr('rx', 2)
      .style('cursor', 'pointer')
      .on('mouseover', function (event, d) {
        d3.select(this).attr('stroke-width', 2).attr('stroke', '#333');

        tooltip
          .style('visibility', 'visible')
          .html(
            `<strong>Date:</strong> ${d.date}<br/>` +
              `<strong>Hour:</strong> ${d.hour}:00<br/>` +
              `<strong>Admissions:</strong> ${d.admissions}<br/>` +
              `<strong>Emergencies:</strong> ${d.emergencies}<br/>` +
              `<strong>Wait Time:</strong> ${d.waitTime} min`
          );
      })
      .on('mousemove', function (event) {
        tooltip
          .style('top', event.pageY - 10 + 'px')
          .style('left', event.pageX + 10 + 'px');
      })
      .on('mouseout', function () {
        d3.select(this).attr('stroke-width', 1).attr('stroke', '#fff');
        tooltip.style('visibility', 'hidden');
      })
      .attr('opacity', 0)
      .transition()
      .duration(500)
      .delay((d, i) => i * 2)
      .attr('opacity', 1);

    // Add X axis
    svg
      .append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale))
      .selectAll('text')
      .attr('fill', '#666')
      .style('font-size', '10px')
      .attr('transform', 'rotate(-45)')
      .style('text-anchor', 'end');

    // Add Y axis
    svg
      .append('g')
      .call(d3.axisLeft(yScale))
      .selectAll('text')
      .attr('fill', '#666')
      .style('font-size', '10px');

    // Add X axis label
    svg
      .append('text')
      .attr('x', width / 2)
      .attr('y', height + 50)
      .attr('text-anchor', 'middle')
      .attr('fill', '#666')
      .style('font-size', '12px')
      .style('font-weight', 'bold')
      .text('Hour of Day');

    // Add Y axis label
    svg
      .append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -height / 2)
      .attr('y', -60)
      .attr('text-anchor', 'middle')
      .attr('fill', '#666')
      .style('font-size', '12px')
      .style('font-weight', 'bold')
      .text('Date');

    // Add legend
    const legendWidth = 300;
    const legendHeight = 10;

    const legendScale = d3.scaleLinear().domain([0, maxValue]).range([0, legendWidth]);

    const legendAxis = d3.axisBottom(legendScale).ticks(5);

    const legend = svg
      .append('g')
      .attr('transform', `translate(${(width - legendWidth) / 2},${height + 55})`);

    // Legend gradient
    const defs = svg.append('defs');
    const linearGradient = defs
      .append('linearGradient')
      .attr('id', 'heatmap-gradient')
      .attr('x1', '0%')
      .attr('x2', '100%')
      .attr('y1', '0%')
      .attr('y2', '0%');

    linearGradient
      .selectAll('stop')
      .data(d3.range(0, 1.1, 0.1))
      .enter()
      .append('stop')
      .attr('offset', d => `${d * 100}%`)
      .attr('stop-color', d => colorScale(d * maxValue));

    legend
      .append('rect')
      .attr('width', legendWidth)
      .attr('height', legendHeight)
      .style('fill', 'url(#heatmap-gradient)');

    legend.append('g').attr('transform', `translate(0,${legendHeight})`).call(legendAxis);

    legend
      .append('text')
      .attr('x', legendWidth / 2)
      .attr('y', -5)
      .attr('text-anchor', 'middle')
      .attr('fill', '#666')
      .style('font-size', '11px')
      .text('Total Admissions + Emergencies');

    return () => {
      tooltip.remove();
    };
  }, [data]);

  return (
    <Paper elevation={0} sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        {title}
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center', overflow: 'auto' }}>
        <svg ref={svgRef} />
      </Box>
    </Paper>
  );
};
