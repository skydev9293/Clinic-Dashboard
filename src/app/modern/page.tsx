'use client';

import React from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Grid,
  Typography,
  AppBar,
  Toolbar,
  Avatar,
  Button,
  IconButton,
  alpha,
  Fade,
  Grow,
} from '@mui/material';
import {
  LocalHospital as HospitalIcon,
  People as PeopleIcon,
  EventNote as EventIcon,
  AttachMoney as MoneyIcon,
  BedroomParent as BedIcon,
  AccessTime as TimeIcon,
  SentimentSatisfied as SatisfactionIcon,
  Warning as WarningIcon,
  Dashboard as DashboardIcon,
  Analytics as AnalyticsIcon,
  NotificationsNone as NotificationsIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { ModernMetricCard } from '@/components/ModernMetricCard';
import { PatientStatsChart } from '@/components/PatientStatsChart';
import { RevenueChart } from '@/components/RevenueChart';
import { DepartmentPieChart } from '@/components/DepartmentPieChart';
import { AppointmentsTrendChart } from '@/components/AppointmentsTrendChart';
import { DepartmentTable } from '@/components/DepartmentTable';
import {
  mockDashboardMetrics,
  mockDailyStats,
  mockRevenue,
  mockDepartmentStats,
} from '@/data/mockData';
import { formatCurrency, formatPercentage } from '@/utils/formatters';

const gradients = {
  blue: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  green: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)',
  red: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  purple: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  orange: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  pink: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
  teal: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  yellow: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
};

export default function ModernDashboard() {
  const metrics = mockDashboardMetrics;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 50%, ${alpha('#667eea', 0.1)} 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, ${alpha('#764ba2', 0.1)} 0%, transparent 50%)
          `,
          pointerEvents: 'none',
        },
      }}
    >
      {/* Modern Header */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          color: '#fff',
        }}
      >
        <Toolbar sx={{ py: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                background: 'linear-gradient(135deg, #fff 0%, #f0f0f0 100%)',
                borderRadius: '14px',
                p: 1,
                display: 'flex',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              }}
            >
              <HospitalIcon sx={{ fontSize: 28, color: '#667eea' }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, lineHeight: 1, color: '#fff' }}>
                HealthCare Pro
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>
                Analytics Dashboard
              </Typography>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Navigation Buttons */}
          <Box sx={{ display: 'flex', gap: 1, mr: 2 }}>
            <Button
              startIcon={<DashboardIcon />}
              sx={{
                color: '#fff',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
                '&:hover': { background: 'rgba(255, 255, 255, 0.3)' },
                borderRadius: '12px',
                fontWeight: 600,
              }}
            >
              Dashboard
            </Button>
            <Link href="/analytics" passHref legacyBehavior>
              <Button
                component="a"
                startIcon={<AnalyticsIcon />}
                sx={{
                  color: '#fff',
                  background: 'rgba(255, 255, 255, 0.1)',
                  '&:hover': { background: 'rgba(255, 255, 255, 0.2)' },
                  borderRadius: '12px',
                  fontWeight: 600,
                }}
              >
                Advanced
              </Button>
            </Link>
          </Box>

          <IconButton sx={{ color: '#fff', mr: 1 }}>
            <NotificationsIcon />
          </IconButton>
          <IconButton sx={{ color: '#fff', mr: 2 }}>
            <SettingsIcon />
          </IconButton>
          <Avatar
            sx={{
              background: 'linear-gradient(135deg, #fff 0%, #f0f0f0 100%)',
              color: '#667eea',
              fontWeight: 700,
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            }}
          >
            AD
          </Avatar>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ mt: 4, mb: 6, position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <Fade in timeout={600}>
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 900,
                color: '#fff',
                mb: 1.5,
                textShadow: '0 2px 4px rgba(0,0,0,0.1)',
              }}
            >
              Welcome back, Admin 👋
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'rgba(255,255,255,0.9)',
                fontWeight: 500,
                maxWidth: 600,
              }}
            >
              Here's what's happening with your healthcare facility today
            </Typography>
          </Box>
        </Fade>

        {/* Key Metrics Grid */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            {
              title: 'Total Patients',
              value: metrics.totalPatients.toLocaleString(),
              subtitle: `${metrics.activePatients} active`,
              trend: 'up' as const,
              trendValue: '+12%',
              icon: <PeopleIcon />,
              gradient: gradients.blue,
              delay: 0,
            },
            {
              title: 'Active Cases',
              value: metrics.activePatients,
              subtitle: 'Currently admitted',
              trend: 'stable' as const,
              trendValue: '0%',
              icon: <BedIcon />,
              gradient: gradients.green,
              delay: 100,
            },
            {
              title: 'Critical',
              value: metrics.criticalPatients,
              subtitle: 'Need attention',
              trend: 'down' as const,
              trendValue: '-25%',
              icon: <WarningIcon />,
              gradient: gradients.red,
              delay: 200,
            },
            {
              title: 'Appointments',
              value: metrics.todayAppointments,
              subtitle: 'Scheduled today',
              trend: 'up' as const,
              trendValue: '+8%',
              icon: <EventIcon />,
              gradient: gradients.purple,
              delay: 300,
            },
            {
              title: 'Monthly Revenue',
              value: formatCurrency(metrics.monthlyRevenue),
              subtitle: 'This month',
              trend: 'up' as const,
              trendValue: '+15%',
              icon: <MoneyIcon />,
              gradient: gradients.orange,
              delay: 400,
            },
            {
              title: 'Bed Occupancy',
              value: formatPercentage(metrics.occupancyRate),
              subtitle: 'Capacity used',
              trend: 'stable' as const,
              trendValue: '+2%',
              icon: <BedIcon />,
              gradient: gradients.pink,
              delay: 500,
            },
            {
              title: 'Satisfaction',
              value: `${metrics.patientSatisfaction}/5.0`,
              subtitle: 'Patient rating',
              trend: 'up' as const,
              trendValue: '+0.3',
              icon: <SatisfactionIcon />,
              gradient: gradients.teal,
              delay: 600,
            },
            {
              title: 'Avg Wait',
              value: `${metrics.averageWaitTime} min`,
              subtitle: 'Wait time',
              trend: 'down' as const,
              trendValue: '-5 min',
              icon: <TimeIcon />,
              gradient: gradients.yellow,
              delay: 700,
            },
          ].map((metric, index) => (
            <Grow key={metric.title} in timeout={500 + metric.delay}>
              <Grid item xs={12} sm={6} md={3}>
                <ModernMetricCard {...metric} />
              </Grid>
            </Grow>
          ))}
        </Grid>

        {/* Charts Section */}
        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid item xs={12} lg={8}>
            <Fade in timeout={1000}>
              <Box>
                <PatientStatsChart data={mockDailyStats} title="Patient Admissions Trend (30 Days)" />
              </Box>
            </Fade>
          </Grid>
          <Grid item xs={12} lg={4}>
            <Fade in timeout={1200}>
              <Box>
                <DepartmentPieChart data={mockDepartmentStats} title="Patient Distribution by Department" />
              </Box>
            </Fade>
          </Grid>
        </Grid>

        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid item xs={12} lg={8}>
            <Fade in timeout={1400}>
              <Box>
                <AppointmentsTrendChart data={mockDailyStats} title="Appointments Trend (30 Days)" />
              </Box>
            </Fade>
          </Grid>
          <Grid item xs={12} lg={4}>
            <Fade in timeout={1600}>
              <Box>
                <RevenueChart data={mockRevenue} title="Revenue by Department" />
              </Box>
            </Fade>
          </Grid>
        </Grid>

        {/* Department Table */}
        <Fade in timeout={1800}>
          <Box>
            <DepartmentTable data={mockDepartmentStats} title="Department Performance Overview" />
          </Box>
        </Fade>
      </Container>

      {/* Floating Action Button */}
      <Box
        sx={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          zIndex: 1000,
        }}
      >
        <Button
          variant="contained"
          size="large"
          startIcon={<AnalyticsIcon />}
          component={Link}
          href="/analytics"
          sx={{
            borderRadius: '50px',
            px: 3,
            py: 1.5,
            fontSize: '1rem',
            fontWeight: 700,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
            '&:hover': {
              boxShadow: '0 15px 40px rgba(102, 126, 234, 0.5)',
              transform: 'translateY(-2px)',
            },
          }}
        >
          View Analytics
        </Button>
      </Box>
    </Box>
  );
}
