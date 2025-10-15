import React from 'react';
import { render, screen } from '@testing-library/react';
import { MetricCard } from '@/components/MetricCard';
import { People as PeopleIcon } from '@mui/icons-material';

describe('MetricCard Component', () => {
  it('should render title and value correctly', () => {
    render(<MetricCard title="Total Patients" value={150} />);

    expect(screen.getByText('Total Patients')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
  });

  it('should render subtitle when provided', () => {
    render(
      <MetricCard
        title="Active Patients"
        value={50}
        subtitle="Currently admitted"
      />
    );

    expect(screen.getByText('Currently admitted')).toBeInTheDocument();
  });

  it('should render trend indicator when provided', () => {
    render(
      <MetricCard
        title="Revenue"
        value="$50K"
        trend="up"
        trendValue="+12%"
      />
    );

    expect(screen.getByText('+12%')).toBeInTheDocument();
  });

  it('should render icon when provided', () => {
    const { container } = render(
      <MetricCard
        title="Patients"
        value={100}
        icon={<PeopleIcon data-testid="people-icon" />}
      />
    );

    expect(screen.getByTestId('people-icon')).toBeInTheDocument();
  });

  it('should accept string values', () => {
    render(<MetricCard title="Satisfaction" value="4.5/5.0" />);

    expect(screen.getByText('4.5/5.0')).toBeInTheDocument();
  });

  it('should accept numeric values', () => {
    render(<MetricCard title="Count" value={42} />);

    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('should render with custom color', () => {
    render(
      <MetricCard
        title="Custom"
        value={100}
        color="#ff0000"
        icon={<PeopleIcon data-testid="custom-icon" />}
      />
    );

    // Just verify the icon is rendered, color styling is handled by MUI
    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });
});
