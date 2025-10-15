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
  IconButton,
  Avatar,
  Button,
} from '@mui/material';
import { Analytics as AnalyticsIcon } from '@mui/icons-material';
import {
  LocalHospital as HospitalIcon,
  People as PeopleIcon,
  EventNote as EventIcon,
  AttachMoney as MoneyIcon,
  BedroomParent as BedIcon,
  AccessTime as TimeIcon,
  SentimentSatisfied as SatisfactionIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { MetricCard } from '@/components/MetricCard';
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

export default function DashboardPage() {
  const metrics = mockDashboardMetrics;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Header */}
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#fff', color: '#333' }}>
        <Toolbar>
          <HospitalIcon sx={{ mr: 2, color: '#1976d2', fontSize: 32 }} />
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Clinic Dashboard
          </Typography>
          <Link href="/modern" passHref legacyBehavior>
            <Button
              variant="contained"
              startIcon={<AnalyticsIcon />}
              sx={{
                mr: 1,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5568d3 0%, #6a3f8f 100%)',
                },
              }}
            >
              Modern UI
            </Button>
          </Link>
          <Link href="/analytics" passHref legacyBehavior>
            <Button
              variant="outlined"
              startIcon={<AnalyticsIcon />}
              sx={{ mr: 2 }}
            >
              Advanced Analytics
            </Button>
          </Link>
          <Typography variant="body2" sx={{ mr: 2, color: '#666' }}>
            Admin Portal
          </Typography>
          <Avatar sx={{ bgcolor: '#1976d2' }}>A</Avatar>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
        {/* Page Title */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Healthcare Analytics Overview
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Real-time insights and performance metrics for clinic operations
          </Typography>
        </Box>

        {/* Key Metrics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Total Patients"
              value={metrics.totalPatients}
              subtitle="Registered patients"
              trend="up"
              trendValue="+12%"
              icon={<PeopleIcon />}
              color="#1976d2"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Active Patients"
              value={metrics.activePatients}
              subtitle="Currently admitted"
              trend="stable"
              trendValue="0%"
              icon={<BedIcon />}
              color="#4caf50"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Critical Cases"
              value={metrics.criticalPatients}
              subtitle="Require immediate attention"
              trend="down"
              trendValue="-25%"
              icon={<WarningIcon />}
              color="#f44336"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Today's Appointments"
              value={metrics.todayAppointments}
              subtitle="Scheduled for today"
              trend="up"
              trendValue="+8%"
              icon={<EventIcon />}
              color="#9c27b0"
            />
          </Grid>
        </Grid>

        {/* Secondary Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Monthly Revenue"
              value={formatCurrency(metrics.monthlyRevenue)}
              subtitle="Current month"
              trend="up"
              trendValue="+15%"
              icon={<MoneyIcon />}
              color="#ff9800"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Bed Occupancy"
              value={formatPercentage(metrics.occupancyRate)}
              subtitle="Capacity utilization"
              trend="stable"
              trendValue="+2%"
              icon={<BedIcon />}
              color="#2196f3"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Patient Satisfaction"
              value={`${metrics.patientSatisfaction}/5.0`}
              subtitle="Average rating"
              trend="up"
              trendValue="+0.3"
              icon={<SatisfactionIcon />}
              color="#4caf50"
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <MetricCard
              title="Avg Wait Time"
              value={`${metrics.averageWaitTime} min`}
              subtitle="Patient wait time"
              trend="down"
              trendValue="-5 min"
              icon={<TimeIcon />}
              color="#673ab7"
            />
          </Grid>
        </Grid>

        {/* Charts Section */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} lg={8}>
            <PatientStatsChart data={mockDailyStats} title="Patient Admissions Trend (30 Days)" />
          </Grid>
          <Grid item xs={12} lg={4}>
            <DepartmentPieChart data={mockDepartmentStats} title="Patient Distribution by Department" />
          </Grid>
        </Grid>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} lg={8}>
            <AppointmentsTrendChart data={mockDailyStats} title="Appointments Trend (30 Days)" />
          </Grid>
          <Grid item xs={12} lg={4}>
            <Box sx={{ height: '100%' }}>
              <RevenueChart data={mockRevenue} title="Revenue by Department" />
            </Box>
          </Grid>
        </Grid>

        {/* Department Performance Table */}
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <DepartmentTable data={mockDepartmentStats} title="Department Performance Overview" />
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 3,
          px: 2,
          mt: 'auto',
          backgroundColor: '#fff',
          borderTop: '1px solid #e0e0e0',
        }}
      >
        <Container maxWidth="xl">
          <Typography variant="body2" color="text.secondary" align="center">
            Clinic Dashboard © 2024 | Healthcare Analytics Platform
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
