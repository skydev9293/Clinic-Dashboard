'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  Tabs,
  Tab,
  Card,
  CardContent,
  Divider,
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
  LocalPharmacy as PharmacyIcon,
  Science as ScienceIcon,
  MedicalServices as MedicalIcon,
  Healing as HealingIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as StaffIcon,
  Biotech as BiotechIcon,
} from '@mui/icons-material';
import { MetricCard } from '@/components/MetricCard';
import { HeatmapChart } from '@/components/HeatmapChart';
import { ResourceGaugeChart } from '@/components/ResourceGaugeChart';
import { AdvancedDataTable } from '@/components/AdvancedDataTable';
import { RevenueChart } from '@/components/RevenueChart';
import { DepartmentPieChart } from '@/components/DepartmentPieChart';
import {
  largePatientsDataset,
  largeAppointmentsDataset,
  staffDataset,
  equipmentDataset,
  surgeriesDataset,
  labTestsDataset,
  bedsDataset,
  medicationsDataset,
  emergencyCasesDataset,
  billingsDataset,
  hourlyStatsDataset,
  resourceUtilizationDataset,
} from '@/data/largeDataset';
import { mockRevenue, mockDepartmentStats } from '@/data/mockData';
import { formatCurrency, abbreviateNumber } from '@/utils/formatters';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function AnalyticsDashboard() {
  const [tabValue, setTabValue] = useState(0);

  // Calculate comprehensive metrics
  const totalPatients = largePatientsDataset.length;
  const activePatients = largePatientsDataset.filter(p => p.status === 'Active').length;
  const criticalPatients = largePatientsDataset.filter(p => p.status === 'Critical').length;
  const dischargedPatients = largePatientsDataset.filter(p => p.status === 'Discharged').length;

  const totalAppointments = largeAppointmentsDataset.length;
  const scheduledAppointments = largeAppointmentsDataset.filter(a => a.status === 'Scheduled').length;
  const completedAppointments = largeAppointmentsDataset.filter(a => a.status === 'Completed').length;
  const cancelledAppointments = largeAppointmentsDataset.filter(a => a.status === 'Cancelled').length;

  const totalStaff = staffDataset.length;
  const activeStaff = staffDataset.filter(s => s.status === 'Active').length;
  const doctorsCount = staffDataset.filter(s => s.role === 'Doctor').length;
  const nursesCount = staffDataset.filter(s => s.role === 'Nurse').length;

  const totalBeds = bedsDataset.length;
  const occupiedBeds = bedsDataset.filter(b => b.status === 'Occupied').length;
  const bedOccupancy = (occupiedBeds / totalBeds) * 100;

  const totalEquipment = equipmentDataset.length;
  const equipmentInUse = equipmentDataset.filter(e => e.status === 'In Use').length;
  const equipmentUtilization = (equipmentInUse / totalEquipment) * 100;

  const totalSurgeries = surgeriesDataset.length;
  const completedSurgeries = surgeriesDataset.filter(s => s.status === 'Completed').length;
  const successfulSurgeries = surgeriesDataset.filter(
    s => s.status === 'Completed' && s.outcome === 'Success'
  ).length;
  const surgerySuccessRate =
    completedSurgeries > 0 ? (successfulSurgeries / completedSurgeries) * 100 : 0;

  const totalLabTests = labTestsDataset.length;
  const completedLabTests = labTestsDataset.filter(t => t.status === 'Completed').length;
  const pendingLabTests = labTestsDataset.filter(t => t.status === 'Pending').length;

  const totalRevenue = billingsDataset.reduce((sum, b) => sum + b.totalAmount, 0);
  const collectedRevenue = billingsDataset.reduce((sum, b) => sum + b.paidAmount, 0);
  const pendingRevenue = billingsDataset.reduce((sum, b) => sum + b.pendingAmount, 0);
  const revenueCollectionRate = (collectedRevenue / totalRevenue) * 100;

  const emergencyCount = emergencyCasesDataset.length;
  const criticalEmergencies = emergencyCasesDataset.filter(e => e.severity === 'Critical').length;

  const lowStockMeds = medicationsDataset.filter(m => m.stock < m.reorderLevel).length;

  const avgPatientAge =
    largePatientsDataset.reduce((sum, p) => sum + p.age, 0) / largePatientsDataset.length;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Header */}
      <AppBar position="static" elevation={0} sx={{ bgcolor: '#fff', color: '#333' }}>
        <Toolbar>
          <HospitalIcon sx={{ mr: 2, color: '#1976d2', fontSize: 32 }} />
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Advanced Analytics Dashboard
          </Typography>
          <Typography variant="body2" sx={{ mr: 2, color: '#666' }}>
            {totalPatients.toLocaleString()} Total Patients | {activeStaff} Active Staff
          </Typography>
          <Avatar sx={{ bgcolor: '#1976d2' }}>A</Avatar>
        </Toolbar>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: '#fff' }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="Overview" />
            <Tab label="Patient Management" />
            <Tab label="Financial Analytics" />
            <Tab label="Operations" />
          </Tabs>
        </Box>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
        {/* Tab 0: Overview */}
        <TabPanel value={tabValue} index={0}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            Comprehensive Hospital Overview
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Real-time analytics with {totalPatients.toLocaleString()} patients and{' '}
            {totalAppointments.toLocaleString()} appointments
          </Typography>

          {/* Primary Metrics - Row 1 */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Total Patients"
                value={totalPatients.toLocaleString()}
                subtitle={`${activePatients} active`}
                trend="up"
                trendValue="+12%"
                icon={<PeopleIcon />}
                color="#1976d2"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Active Patients"
                value={activePatients}
                subtitle={`${criticalPatients} critical`}
                trend="stable"
                trendValue="0%"
                icon={<BedIcon />}
                color="#4caf50"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Critical Cases"
                value={criticalPatients}
                subtitle="Immediate attention"
                trend="down"
                trendValue="-8%"
                icon={<WarningIcon />}
                color="#f44336"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Discharged"
                value={dischargedPatients}
                subtitle="This period"
                trend="up"
                trendValue="+15%"
                icon={<TrendingUpIcon />}
                color="#9c27b0"
              />
            </Grid>
          </Grid>

          {/* Secondary Metrics - Row 2 */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Total Appointments"
                value={abbreviateNumber(totalAppointments)}
                subtitle={`${scheduledAppointments} scheduled`}
                trend="up"
                trendValue="+18%"
                icon={<EventIcon />}
                color="#ff9800"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Bed Occupancy"
                value={`${bedOccupancy.toFixed(1)}%`}
                subtitle={`${occupiedBeds}/${totalBeds} beds`}
                trend="up"
                trendValue="+3%"
                icon={<BedIcon />}
                color="#2196f3"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Surgery Success Rate"
                value={`${surgerySuccessRate.toFixed(1)}%`}
                subtitle={`${completedSurgeries} completed`}
                trend="up"
                trendValue="+2.5%"
                icon={<MedicalIcon />}
                color="#4caf50"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Revenue Collection"
                value={`${revenueCollectionRate.toFixed(1)}%`}
                subtitle={formatCurrency(collectedRevenue)}
                trend="up"
                trendValue="+5%"
                icon={<MoneyIcon />}
                color="#00bcd4"
              />
            </Grid>
          </Grid>

          {/* Tertiary Metrics - Row 3 */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Active Staff"
                value={activeStaff}
                subtitle={`${doctorsCount} doctors, ${nursesCount} nurses`}
                trend="stable"
                trendValue="0%"
                icon={<StaffIcon />}
                color="#673ab7"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Lab Tests"
                value={abbreviateNumber(totalLabTests)}
                subtitle={`${pendingLabTests} pending`}
                trend="up"
                trendValue="+22%"
                icon={<ScienceIcon />}
                color="#ff5722"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Emergency Cases"
                value={emergencyCount}
                subtitle={`${criticalEmergencies} critical`}
                trend="down"
                trendValue="-5%"
                icon={<HealingIcon />}
                color="#f44336"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Equipment Utilization"
                value={`${equipmentUtilization.toFixed(1)}%`}
                subtitle={`${equipmentInUse}/${totalEquipment} in use`}
                trend="up"
                trendValue="+7%"
                icon={<BiotechIcon />}
                color="#009688"
              />
            </Grid>
          </Grid>

          {/* Additional Metrics - Row 4 */}
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Total Revenue"
                value={formatCurrency(totalRevenue)}
                subtitle="All transactions"
                trend="up"
                trendValue="+16%"
                icon={<MoneyIcon />}
                color="#795548"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Pending Revenue"
                value={formatCurrency(pendingRevenue)}
                subtitle="To be collected"
                trend="down"
                trendValue="-3%"
                icon={<TrendingDownIcon />}
                color="#ff9800"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Low Stock Alerts"
                value={lowStockMeds}
                subtitle="Medications below threshold"
                trend="stable"
                trendValue="0"
                icon={<PharmacyIcon />}
                color="#e91e63"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <MetricCard
                title="Avg. Patient Age"
                value={avgPatientAge.toFixed(1)}
                subtitle="Years"
                trend="stable"
                trendValue="0"
                icon={<PeopleIcon />}
                color="#607d8b"
              />
            </Grid>
          </Grid>

          {/* Resource Gauges */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12}>
              <ResourceGaugeChart
                data={[
                  { label: 'Bed Occupancy', value: bedOccupancy, max: 100, color: '#1976d2' },
                  {
                    label: 'Equipment Usage',
                    value: equipmentUtilization,
                    max: 100,
                    color: '#4caf50',
                  },
                  {
                    label: 'Surgery Success',
                    value: surgerySuccessRate,
                    max: 100,
                    color: '#9c27b0',
                  },
                  {
                    label: 'Revenue Collection',
                    value: revenueCollectionRate,
                    max: 100,
                    color: '#ff9800',
                  },
                ]}
                title="Resource Utilization Overview"
              />
            </Grid>
          </Grid>

          {/* Heatmap */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12}>
              <HeatmapChart
                data={hourlyStatsDataset}
                title="Patient Admissions & Emergencies Heatmap (Last 7 Days)"
              />
            </Grid>
          </Grid>

          {/* Charts */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <RevenueChart data={mockRevenue} title="Revenue by Department (30 Days)" />
            </Grid>
            <Grid item xs={12} md={6}>
              <DepartmentPieChart data={mockDepartmentStats} title="Patient Distribution" />
            </Grid>
          </Grid>
        </TabPanel>

        {/* Tab 1: Patient Management */}
        <TabPanel value={tabValue} index={1}>
          <AdvancedDataTable data={largePatientsDataset} title="Patient Management System" />
        </TabPanel>

        {/* Tab 2: Financial Analytics */}
        <TabPanel value={tabValue} index={2}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
            Financial Analytics
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Total Revenue
                  </Typography>
                  <Typography variant="h4" color="primary" sx={{ fontWeight: 700 }}>
                    {formatCurrency(totalRevenue)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    From {billingsDataset.length} transactions
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Collected
                  </Typography>
                  <Typography variant="h4" color="success.main" sx={{ fontWeight: 700 }}>
                    {formatCurrency(collectedRevenue)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {revenueCollectionRate.toFixed(1)}% collection rate
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Pending
                  </Typography>
                  <Typography variant="h4" color="warning.main" sx={{ fontWeight: 700 }}>
                    {formatCurrency(pendingRevenue)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    To be collected
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12}>
              <RevenueChart data={mockRevenue} title="Revenue Trends" />
            </Grid>
          </Grid>
        </TabPanel>

        {/* Tab 3: Operations */}
        <TabPanel value={tabValue} index={3}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
            Operational Metrics
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography variant="body2" color="text.secondary">
                    Total Surgeries
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, my: 1 }}>
                    {totalSurgeries}
                  </Typography>
                  <Typography variant="body2" color="success.main">
                    {successfulSurgeries} successful
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography variant="body2" color="text.secondary">
                    Lab Tests
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, my: 1 }}>
                    {totalLabTests}
                  </Typography>
                  <Typography variant="body2" color="info.main">
                    {completedLabTests} completed
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography variant="body2" color="text.secondary">
                    Total Beds
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, my: 1 }}>
                    {totalBeds}
                  </Typography>
                  <Typography variant="body2" color="primary.main">
                    {occupiedBeds} occupied
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent>
                  <Typography variant="body2" color="text.secondary">
                    Equipment
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, my: 1 }}>
                    {totalEquipment}
                  </Typography>
                  <Typography variant="body2" color="warning.main">
                    {equipmentInUse} in use
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>
      </Container>
    </Box>
  );
}
