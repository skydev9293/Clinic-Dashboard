'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Box, Typography, Paper } from '@mui/material';
import { Revenue } from '@/types';
import { groupRevenueByDepartment } from '@/utils/calculations';

interface RevenueChartProps {
  data: Revenue[];
  title: string;
}

export const RevenueChart: React.FC<RevenueChartProps> = ({ data, title }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    // Clear previous content
    d3.select(svgRef.current).selectAll('*').remove();

    const groupedData = groupRevenueByDepartment(data);
    const chartData = Object.entries(groupedData).map(([department, amount]) => ({
      department,
      amount,
    }));

    const margin = { top: 20, right: 30, bottom: 60, left: 60 };
    const width = 800 - margin.left - margin.right;
    const height = 350 - margin.top - margin.bottom;

    const svg = d3
      .select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Create scales
    const xScale = d3
      .scaleBand()
      .domain(chartData.map(d => d.department))
      .range([0, width])
      .padding(0.3);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(chartData, d => d.amount) || 0])
      .nice()
      .range([height, 0]);

    // Color scale
    const colorScale = d3
      .scaleOrdinal()
      .domain(chartData.map(d => d.department))
      .range(['#1976d2', '#9c27b0', '#f44336', '#4caf50', '#ff9800', '#2196f3']);

    // Add bars
    svg
      .selectAll('.bar')
      .data(chartData)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', d => xScale(d.department) || 0)
      .attr('width', xScale.bandwidth())
      .attr('y', height)
      .attr('height', 0)
      .attr('fill', d => colorScale(d.department) as string)
      .attr('rx', 4)
      .style('cursor', 'pointer')
      .on('mouseover', function (event, d) {
        d3.select(this).attr('opacity', 0.8);

        // Show tooltip
        const xPos = (xScale(d.department) || 0) + xScale.bandwidth() / 2;
        const yPos = yScale(d.amount);

        const tooltip = svg
          .append('g')
          .attr('class', 'tooltip')
          .attr('transform', `translate(${xPos}, ${yPos - 10})`);

        tooltip
          .append('rect')
          .attr('x', -45)
          .attr('y', -35)
          .attr('width', 90)
          .attr('height', 30)
          .attr('fill', 'rgba(0,0,0,0.8)')
          .attr('rx', 4);

        tooltip
          .append('text')
          .attr('text-anchor', 'middle')
          .attr('y', -15)
          .attr('fill', '#fff')
          .attr('font-size', '12px')
          .attr('font-weight', 'bold')
          .text(`$${(d.amount / 1000).toFixed(0)}K`);
      })
      .on('mouseout', function () {
        d3.select(this).attr('opacity', 1);
        svg.selectAll('.tooltip').remove();
      })
      .transition()
      .duration(800)
      .attr('y', d => yScale(d.amount))
      .attr('height', d => height - yScale(d.amount));

    // Add value labels on top of bars
    svg
      .selectAll('.label')
      .data(chartData)
      .enter()
      .append('text')
      .attr('class', 'label')
      .attr('x', d => (xScale(d.department) || 0) + xScale.bandwidth() / 2)
      .attr('y', d => yScale(d.amount) - 8)
      .attr('text-anchor', 'middle')
      .attr('fill', '#666')
      .attr('font-size', '12px')
      .attr('font-weight', 'bold')
      .attr('opacity', 0)
      .text(d => `$${(d.amount / 1000).toFixed(0)}K`)
      .transition()
      .delay(800)
      .duration(400)
      .attr('opacity', 1);

    // Add X axis
    svg
      .append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale))
      .selectAll('text')
      .attr('fill', '#666')
      .attr('transform', 'rotate(-15)')
      .style('text-anchor', 'end')
      .style('font-size', '11px');

    // Add Y axis
    svg
      .append('g')
      .call(
        d3
          .axisLeft(yScale)
          .ticks(6)
          .tickFormat(d => `$${(d as number) / 1000}K`)
      )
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
      .attr('y', -45)
      .attr('x', -height / 2)
      .attr('text-anchor', 'middle')
      .attr('fill', '#666')
      .style('font-size', '12px')
      .text('Revenue (USD)');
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
