import React from 'react';
import { render, screen } from '@testing-library/react';
import { AppointmentsTrendChart } from '@/components/AppointmentsTrendChart';
import { DailyStats } from '@/types';

const mockData: DailyStats[] = [
  { date: '2024-01-01', patients: 45, appointments: 30, revenue: 50000 },
  { date: '2024-01-02', patients: 52, appointments: 35, revenue: 55000 },
  { date: '2024-01-03', patients: 48, appointments: 32, revenue: 52000 },
];

describe('AppointmentsTrendChart Component', () => {
  it('should render chart title', () => {
    render(<AppointmentsTrendChart data={mockData} title="Appointments Trend" />);

    expect(screen.getByText('Appointments Trend')).toBeInTheDocument();
  });

  it('should render SVG element', () => {
    const { container } = render(
      <AppointmentsTrendChart data={mockData} title="Test Chart" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should handle empty data array', () => {
    const { container } = render(
      <AppointmentsTrendChart data={[]} title="Empty Chart" />
    );

    expect(screen.getByText('Empty Chart')).toBeInTheDocument();
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should create visualization elements', () => {
    const { container } = render(
      <AppointmentsTrendChart data={mockData} title="Test" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();

    // Check if SVG has been populated with paths
    const paths = container.querySelectorAll('path');
    expect(paths.length).toBeGreaterThan(0);
  });

  it('should render data points as circles', () => {
    const { container } = render(
      <AppointmentsTrendChart data={mockData} title="Test" />
    );

    // D3 creates circles for data points
    const circles = container.querySelectorAll('circle');
    expect(circles.length).toBeGreaterThan(0);
  });
});
