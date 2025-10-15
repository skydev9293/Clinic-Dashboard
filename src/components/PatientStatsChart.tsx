'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Box, Typography, Paper } from '@mui/material';
import { DailyStats } from '@/types';

interface PatientStatsChartProps {
  data: DailyStats[];
  title: string;
}

export const PatientStatsChart: React.FC<PatientStatsChartProps> = ({ data, title }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    // Clear previous content
    d3.select(svgRef.current).selectAll('*').remove();

    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    const width = 800 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const svg = d3
      .select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Parse dates
    const parseDate = d3.timeParse('%Y-%m-%d');
    const formattedData = data.map(d => ({
      ...d,
      parsedDate: parseDate(d.date) || new Date(),
    }));

    // Create scales
    const xScale = d3
      .scaleTime()
      .domain(d3.extent(formattedData, d => d.parsedDate) as [Date, Date])
      .range([0, width]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(formattedData, d => d.patients) || 0])
      .nice()
      .range([height, 0]);

    // Create line generator
    const line = d3
      .line<typeof formattedData[0]>()
      .x(d => xScale(d.parsedDate))
      .y(d => yScale(d.patients))
      .curve(d3.curveMonotoneX);

    // Add gradient
    const gradient = svg
      .append('defs')
      .append('linearGradient')
      .attr('id', 'line-gradient')
      .attr('gradientUnits', 'userSpaceOnUse')
      .attr('x1', 0)
      .attr('y1', yScale(0))
      .attr('x2', 0)
      .attr('y2', yScale(d3.max(formattedData, d => d.patients) || 0));

    gradient.append('stop').attr('offset', '0%').attr('stop-color', '#1976d2');
    gradient.append('stop').attr('offset', '100%').attr('stop-color', '#42a5f5');

    // Add area under the line
    const area = d3
      .area<typeof formattedData[0]>()
      .x(d => xScale(d.parsedDate))
      .y0(height)
      .y1(d => yScale(d.patients))
      .curve(d3.curveMonotoneX);

    svg
      .append('path')
      .datum(formattedData)
      .attr('fill', 'url(#line-gradient)')
      .attr('fill-opacity', 0.1)
      .attr('d', area);

    // Add line
    svg
      .append('path')
      .datum(formattedData)
      .attr('fill', 'none')
      .attr('stroke', 'url(#line-gradient)')
      .attr('stroke-width', 3)
      .attr('d', line);

    // Add dots
    svg
      .selectAll('.dot')
      .data(formattedData)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', d => xScale(d.parsedDate))
      .attr('cy', d => yScale(d.patients))
      .attr('r', 4)
      .attr('fill', '#1976d2')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseover', function (event, d) {
        d3.select(this).attr('r', 6);

        // Show tooltip
        const tooltip = svg
          .append('g')
          .attr('class', 'tooltip')
          .attr('transform', `translate(${xScale(d.parsedDate)}, ${yScale(d.patients) - 10})`);

        tooltip
          .append('rect')
          .attr('x', -40)
          .attr('y', -30)
          .attr('width', 80)
          .attr('height', 25)
          .attr('fill', 'rgba(0,0,0,0.8)')
          .attr('rx', 4);

        tooltip
          .append('text')
          .attr('text-anchor', 'middle')
          .attr('y', -15)
          .attr('fill', '#fff')
          .attr('font-size', '12px')
          .text(`${d.patients} patients`);
      })
      .on('mouseout', function () {
        d3.select(this).attr('r', 4);
        svg.selectAll('.tooltip').remove();
      });

    // Add X axis
    const xAxis = d3.axisBottom(xScale).ticks(6).tickFormat(d3.timeFormat('%b %d') as any);

    svg
      .append('g')
      .attr('transform', `translate(0,${height})`)
      .call(xAxis)
      .selectAll('text')
      .attr('fill', '#666')
      .style('font-size', '12px');

    // Add Y axis
    svg
      .append('g')
      .call(d3.axisLeft(yScale).ticks(5))
      .selectAll('text')
      .attr('fill', '#666')
      .style('font-size', '12px');

    // Style axis lines
    svg.selectAll('.domain').attr('stroke', '#e0e0e0');
    svg.selectAll('.tick line').attr('stroke', '#e0e0e0');

    // Add Y axis label
    svg
      .append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', -35)
      .attr('x', -height / 2)
      .attr('text-anchor', 'middle')
      .attr('fill', '#666')
      .style('font-size', '12px')
      .text('Number of Patients');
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
