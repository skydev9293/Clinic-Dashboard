import React from 'react';
import { render, screen } from '@testing-library/react';
import { PatientStatsChart } from '@/components/PatientStatsChart';
import { DailyStats } from '@/types';

const mockData: DailyStats[] = [
  { date: '2024-01-01', patients: 45, appointments: 30, revenue: 50000 },
  { date: '2024-01-02', patients: 52, appointments: 35, revenue: 55000 },
  { date: '2024-01-03', patients: 48, appointments: 32, revenue: 52000 },
];

describe('PatientStatsChart Component', () => {
  it('should render chart title', () => {
    render(<PatientStatsChart data={mockData} title="Patient Statistics" />);

    expect(screen.getByText('Patient Statistics')).toBeInTheDocument();
  });

  it('should render SVG element', () => {
    const { container } = render(
      <PatientStatsChart data={mockData} title="Test Chart" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should handle empty data array', () => {
    const { container } = render(
      <PatientStatsChart data={[]} title="Empty Chart" />
    );

    expect(screen.getByText('Empty Chart')).toBeInTheDocument();
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should render with provided data', () => {
    const { container } = render(
      <PatientStatsChart data={mockData} title="Test" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();

    // Check if SVG has been populated with elements
    const paths = container.querySelectorAll('path');
    expect(paths.length).toBeGreaterThan(0);
  });

  it('should create visualization elements for data points', () => {
    const { container } = render(
      <PatientStatsChart data={mockData} title="Test" />
    );

    // D3 creates circles for data points
    const circles = container.querySelectorAll('circle');
    expect(circles.length).toBeGreaterThan(0);
  });
});
