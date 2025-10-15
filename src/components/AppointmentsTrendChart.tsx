'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Box, Typography, Paper } from '@mui/material';
import { DailyStats } from '@/types';

interface AppointmentsTrendChartProps {
  data: DailyStats[];
  title: string;
}

export const AppointmentsTrendChart: React.FC<AppointmentsTrendChartProps> = ({ data, title }) => {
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
      .domain([0, d3.max(formattedData, d => d.appointments) || 0])
      .nice()
      .range([height, 0]);

    // Create area generator
    const area = d3
      .area<typeof formattedData[0]>()
      .x(d => xScale(d.parsedDate))
      .y0(height)
      .y1(d => yScale(d.appointments))
      .curve(d3.curveCatmullRom);

    // Add gradient
    const gradient = svg
      .append('defs')
      .append('linearGradient')
      .attr('id', 'area-gradient')
      .attr('gradientUnits', 'userSpaceOnUse')
      .attr('x1', 0)
      .attr('y1', yScale(0))
      .attr('x2', 0)
      .attr('y2', yScale(d3.max(formattedData, d => d.appointments) || 0));

    gradient.append('stop').attr('offset', '0%').attr('stop-color', '#9c27b0');
    gradient.append('stop').attr('offset', '100%').attr('stop-color', '#ba68c8');

    // Add area with animation
    svg
      .append('path')
      .datum(formattedData)
      .attr('fill', 'url(#area-gradient)')
      .attr('fill-opacity', 0.3)
      .attr('d', area)
      .attr('clip-path', 'url(#clip)')
      .transition()
      .duration(1000)
      .attr('fill-opacity', 0.3);

    // Create line generator
    const line = d3
      .line<typeof formattedData[0]>()
      .x(d => xScale(d.parsedDate))
      .y(d => yScale(d.appointments))
      .curve(d3.curveCatmullRom);

    // Add line
    const path = svg
      .append('path')
      .datum(formattedData)
      .attr('fill', 'none')
      .attr('stroke', '#9c27b0')
      .attr('stroke-width', 3)
      .attr('d', line);

    // Animate line drawing
    const pathNode = path.node();
    const totalLength = pathNode && typeof pathNode.getTotalLength === 'function'
      ? pathNode.getTotalLength()
      : 0;

    if (totalLength > 0) {
      path
        .attr('stroke-dasharray', totalLength + ' ' + totalLength)
        .attr('stroke-dashoffset', totalLength)
        .transition()
        .duration(1500)
        .ease(d3.easeLinear)
        .attr('stroke-dashoffset', 0);
    }

    // Add dots with delay
    svg
      .selectAll('.dot')
      .data(formattedData)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', d => xScale(d.parsedDate))
      .attr('cy', d => yScale(d.appointments))
      .attr('r', 0)
      .attr('fill', '#9c27b0')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .transition()
      .delay(1500)
      .duration(400)
      .attr('r', 4)
      .end()
      .then(() => {
        svg
          .selectAll('.dot')
          .on('mouseover', function (event, d: any) {
            d3.select(this).transition().duration(200).attr('r', 6);

            // Show tooltip
            const tooltip = svg
              .append('g')
              .attr('class', 'tooltip')
              .attr(
                'transform',
                `translate(${xScale(d.parsedDate)}, ${yScale(d.appointments) - 10})`
              );

            tooltip
              .append('rect')
              .attr('x', -50)
              .attr('y', -30)
              .attr('width', 100)
              .attr('height', 25)
              .attr('fill', 'rgba(0,0,0,0.8)')
              .attr('rx', 4);

            tooltip
              .append('text')
              .attr('text-anchor', 'middle')
              .attr('y', -15)
              .attr('fill', '#fff')
              .attr('font-size', '12px')
              .text(`${d.appointments} appointments`);
          })
          .on('mouseout', function () {
            d3.select(this).transition().duration(200).attr('r', 4);
            svg.selectAll('.tooltip').remove();
          });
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

    // Add grid lines
    svg
      .append('g')
      .attr('class', 'grid')
      .attr('opacity', 0.1)
      .call(d3.axisLeft(yScale).ticks(5).tickSize(-width).tickFormat(() => ''));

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
      .text('Appointments');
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
