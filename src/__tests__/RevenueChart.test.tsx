import React from 'react';
import { render, screen } from '@testing-library/react';
import { RevenueChart } from '@/components/RevenueChart';
import { Revenue } from '@/types';

const mockData: Revenue[] = [
  {
    date: '2024-01-01',
    amount: 50000,
    department: 'Cardiology',
    category: 'Consultation',
  },
  {
    date: '2024-01-02',
    amount: 75000,
    department: 'Neurology',
    category: 'Surgery',
  },
  {
    date: '2024-01-03',
    amount: 60000,
    department: 'Orthopedics',
    category: 'Laboratory',
  },
];

describe('RevenueChart Component', () => {
  it('should render chart title', () => {
    render(<RevenueChart data={mockData} title="Revenue by Department" />);

    expect(screen.getByText('Revenue by Department')).toBeInTheDocument();
  });

  it('should render SVG element', () => {
    const { container } = render(
      <RevenueChart data={mockData} title="Test Chart" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should handle empty data array', () => {
    const { container } = render(
      <RevenueChart data={[]} title="Empty Chart" />
    );

    expect(screen.getByText('Empty Chart')).toBeInTheDocument();
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should create bar chart elements', () => {
    const { container } = render(
      <RevenueChart data={mockData} title="Test" />
    );

    // D3 creates rectangles for bar chart
    const rects = container.querySelectorAll('rect');
    expect(rects.length).toBeGreaterThan(0);
  });

  it('should render with multiple departments', () => {
    const { container } = render(
      <RevenueChart data={mockData} title="Test" />
    );

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();

    // Check if chart has been populated
    const paths = container.querySelectorAll('path');
    expect(paths.length).toBeGreaterThan(0);
  });
});
