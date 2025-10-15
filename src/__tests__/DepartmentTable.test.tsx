import React from 'react';
import { render, screen } from '@testing-library/react';
import { DepartmentTable } from '@/components/DepartmentTable';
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
];

describe('DepartmentTable Component', () => {
  it('should render table title', () => {
    render(<DepartmentTable data={mockData} title="Department Performance" />);

    expect(screen.getByText('Department Performance')).toBeInTheDocument();
  });

  it('should render all column headers', () => {
    render(<DepartmentTable data={mockData} title="Test" />);

    expect(screen.getByText('Department')).toBeInTheDocument();
    expect(screen.getByText('Patients')).toBeInTheDocument();
    expect(screen.getByText('Appointments')).toBeInTheDocument();
    expect(screen.getByText('Revenue')).toBeInTheDocument();
    expect(screen.getByText('Satisfaction')).toBeInTheDocument();
    expect(screen.getByText('Occupancy')).toBeInTheDocument();
  });

  it('should render department data correctly', () => {
    render(<DepartmentTable data={mockData} title="Test" />);

    expect(screen.getByText('Cardiology')).toBeInTheDocument();
    expect(screen.getByText('Neurology')).toBeInTheDocument();
    expect(screen.getByText('145')).toBeInTheDocument();
    expect(screen.getByText('98')).toBeInTheDocument();
  });

  it('should format revenue as currency', () => {
    render(<DepartmentTable data={mockData} title="Test" />);

    expect(screen.getByText('$285,000')).toBeInTheDocument();
    expect(screen.getByText('$198,000')).toBeInTheDocument();
  });

  it('should display satisfaction ratings', () => {
    render(<DepartmentTable data={mockData} title="Test" />);

    expect(screen.getByText('4.7 ★')).toBeInTheDocument();
    expect(screen.getByText('4.5 ★')).toBeInTheDocument();
  });

  it('should display occupancy percentages', () => {
    render(<DepartmentTable data={mockData} title="Test" />);

    expect(screen.getByText('82%')).toBeInTheDocument();
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('should handle empty data array', () => {
    render(<DepartmentTable data={[]} title="Empty Table" />);

    expect(screen.getByText('Empty Table')).toBeInTheDocument();
    // Should still show headers
    expect(screen.getByText('Department')).toBeInTheDocument();
  });

  it('should render correct number of rows', () => {
    const { container } = render(<DepartmentTable data={mockData} title="Test" />);
    const rows = container.querySelectorAll('tbody tr');

    expect(rows).toHaveLength(2);
  });
});
