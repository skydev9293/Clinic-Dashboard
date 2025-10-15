'use client';

import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Box, Typography, Paper } from '@mui/material';

interface GaugeData {
  label: string;
  value: number;
  max: number;
  color: string;
}

interface ResourceGaugeChartProps {
  data: GaugeData[];
  title: string;
}

export const ResourceGaugeChart: React.FC<ResourceGaugeChartProps> = ({ data, title }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    d3.select(svgRef.current).selectAll('*').remove();

    const width = 800;
    const height = 300;
    const gaugeWidth = width / data.length;
    const radius = Math.min(gaugeWidth, height) / 2 - 20;

    const svg = d3
      .select(svgRef.current)
      .attr('width', width)
      .attr('height', height);

    data.forEach((gauge, i) => {
      const g = svg
        .append('g')
        .attr('transform', `translate(${i * gaugeWidth + gaugeWidth / 2},${height / 2 + 20})`);

      // Background arc
      const backgroundArc = d3
        .arc()
        .innerRadius(radius - 20)
        .outerRadius(radius)
        .startAngle(-Math.PI / 2)
        .endAngle(Math.PI / 2);

      g.append('path')
        .attr('d', backgroundArc as any)
        .attr('fill', '#e0e0e0');

      // Value arc
      const valueArc = d3
        .arc()
        .innerRadius(radius - 20)
        .outerRadius(radius)
        .startAngle(-Math.PI / 2)
        .endAngle(-Math.PI / 2);

      const valuePath = g
        .append('path')
        .attr('d', valueArc as any)
        .attr('fill', gauge.color);

      // Animate
      valuePath
        .transition()
        .duration(1500)
        .attrTween('d', function () {
          const interpolate = d3.interpolate(
            -Math.PI / 2,
            -Math.PI / 2 + Math.PI * (gauge.value / gauge.max)
          );
          return function (t) {
            const endAngle = interpolate(t);
            const arc = d3
              .arc()
              .innerRadius(radius - 20)
              .outerRadius(radius)
              .startAngle(-Math.PI / 2)
              .endAngle(endAngle);
            return arc(null as any) || '';
          };
        });

      // Center value text
      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('y', -10)
        .attr('fill', gauge.color)
        .style('font-size', '32px')
        .style('font-weight', 'bold')
        .text('0')
        .transition()
        .duration(1500)
        .tween('text', function () {
          const interpolate = d3.interpolate(0, gauge.value);
          return function (t) {
            d3.select(this).text(Math.round(interpolate(t)));
          };
        });

      // Percentage sign
      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('y', 20)
        .attr('fill', '#666')
        .style('font-size', '18px')
        .text('%');

      // Label
      g.append('text')
        .attr('text-anchor', 'middle')
        .attr('y', 45)
        .attr('fill', '#666')
        .style('font-size', '12px')
        .style('font-weight', '600')
        .text(gauge.label);
    });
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
