import React from 'react';
import { render, screen } from '@testing-library/react';
import { DepartmentPieChart } from '@/components/DepartmentPieChart';
import { DepartmentStats } from '@/types';

const mockData: DepartmentStats[] = [
  {
    department: 'Cardiology',
    patients: 145,
    revenue: 285000,
    appointments: 89,
    satisfaction: 4.7,
    occupancy: 82,
  },
  {
    department: 'Neurology',
    patients: 98,
    revenue: 198000,
    appointments: 65,
    satisfaction: 4.5,
    occupancy: 75,
  },
  {
    department: 'Orthopedics',
    patients: 132,
    revenue: 312000,
    appointments: 102,
    satisfaction: 4.8,
    occupancy: 88,
  },
];

describe('DepartmentPieChart Component', () => {
  it('should render chart title', () => {
    render(<DepartmentPieChart data={mockData} title="Patient Distribution" />);

    expect(screen.getByText('Patient Distribution')).toBeInTheDocument();
  });

  it('should render SVG element', () => {
    const { container } = render(
      <DepartmentPieChart data={mockData} title="Test Chart" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should handle empty data array', () => {
    const { container } = render(
      <DepartmentPieChart data={[]} title="Empty Chart" />
    );

    expect(screen.getByText('Empty Chart')).toBeInTheDocument();
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should create pie chart arcs', () => {
    const { container } = render(
      <DepartmentPieChart data={mockData} title="Test" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();

    // D3 creates paths for pie chart arcs
    const paths = container.querySelectorAll('path');
    expect(paths.length).toBeGreaterThan(0);
  });

  it('should render center text', () => {
    render(<DepartmentPieChart data={mockData} title="Test" />);

    expect(screen.getByText('Total')).toBeInTheDocument();
  });

  it('should calculate and display total patients', () => {
    render(<DepartmentPieChart data={mockData} title="Test" />);

    const totalPatients = 145 + 98 + 132;
    expect(screen.getByText(`${totalPatients} patients`)).toBeInTheDocument();
  });
});
