'use client';

import React from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  Chip,
  LinearProgress,
} from '@mui/material';
import { DepartmentStats } from '@/types';
import { formatCurrency } from '@/utils/formatters';

interface DepartmentTableProps {
  data: DepartmentStats[];
  title: string;
}

export const DepartmentTable: React.FC<DepartmentTableProps> = ({ data, title }) => {
  const getOccupancyColor = (occupancy: number) => {
    if (occupancy >= 90) return 'error';
    if (occupancy >= 75) return 'warning';
    return 'success';
  };

  const getSatisfactionColor = (satisfaction: number) => {
    if (satisfaction >= 4.5) return 'success';
    if (satisfaction >= 4.0) return 'warning';
    return 'error';
  };

  return (
    <Paper elevation={0} sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
        {title}
      </Typography>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>Department</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>
                Patients
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>
                Appointments
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>
                Revenue
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>
                Satisfaction
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>
                Occupancy
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((dept, index) => (
              <TableRow
                key={dept.department}
                sx={{
                  '&:hover': { backgroundColor: '#f5f5f5' },
                  animation: `fadeIn 0.5s ease-in-out ${index * 0.1}s both`,
                  '@keyframes fadeIn': {
                    '0%': {
                      opacity: 0,
                      transform: 'translateY(10px)',
                    },
                    '100%': {
                      opacity: 1,
                      transform: 'translateY(0)',
                    },
                  },
                }}
              >
                <TableCell component="th" scope="row" sx={{ fontWeight: 600 }}>
                  {dept.department}
                </TableCell>
                <TableCell align="right">{dept.patients}</TableCell>
                <TableCell align="right">{dept.appointments}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  {formatCurrency(dept.revenue)}
                </TableCell>
                <TableCell align="center">
                  <Chip
                    label={`${dept.satisfaction.toFixed(1)} ★`}
                    size="small"
                    color={getSatisfactionColor(dept.satisfaction)}
                    sx={{ fontWeight: 600, minWidth: 70 }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {dept.occupancy}%
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={dept.occupancy}
                      color={getOccupancyColor(dept.occupancy)}
                      sx={{ width: 60, height: 6, borderRadius: 3 }}
                    />
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
