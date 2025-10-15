'use client';

import React, { useState, useMemo } from 'react';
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
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip,
  Button,
  TablePagination,
  TableSortLabel,
} from '@mui/material';
import { Download as DownloadIcon, FilterList as FilterIcon } from '@mui/icons-material';
import { Patient } from '@/types';
import { formatDate } from '@/utils/formatters';

interface AdvancedDataTableProps {
  data: Patient[];
  title: string;
}

type Order = 'asc' | 'desc';
type OrderBy = keyof Patient;

export const AdvancedDataTable: React.FC<AdvancedDataTableProps> = ({ data, title }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [order, setOrder] = useState<Order>('asc');
  const [orderBy, setOrderBy] = useState<OrderBy>('name');

  // Filtering logic
  const filteredData = useMemo(() => {
    return data.filter(patient => {
      const matchesSearch =
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'All' || patient.status === statusFilter;
      const matchesGender = genderFilter === 'All' || patient.gender === genderFilter;

      return matchesSearch && matchesStatus && matchesGender;
    });
  }, [data, searchTerm, statusFilter, genderFilter]);

  // Sorting logic
  const sortedData = useMemo(() => {
    const comparator = (a: Patient, b: Patient) => {
      let aValue = a[orderBy];
      let bValue = b[orderBy];

      if (typeof aValue === 'string') aValue = aValue.toLowerCase();
      if (typeof bValue === 'string') bValue = bValue.toLowerCase();

      if (bValue < aValue) return order === 'asc' ? 1 : -1;
      if (bValue > aValue) return order === 'asc' ? -1 : 1;
      return 0;
    };

    return [...filteredData].sort(comparator);
  }, [filteredData, order, orderBy]);

  // Pagination
  const paginatedData = useMemo(() => {
    const start = page * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, page, rowsPerPage]);

  const handleRequestSort = (property: OrderBy) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleExport = () => {
    const csv = [
      ['ID', 'Name', 'Age', 'Gender', 'Diagnosis', 'Admission Date', 'Status'],
      ...filteredData.map(p => [
        p.id,
        p.name,
        p.age,
        p.gender,
        p.diagnosis,
        p.admissionDate,
        p.status,
      ]),
    ]
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'patients_export.csv';
    a.click();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Critical':
        return 'error';
      case 'Discharged':
        return 'default';
      default:
        return 'default';
    }
  };

  return (
    <Paper elevation={0} sx={{ p: 3, height: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Button
          variant="outlined"
          startIcon={<DownloadIcon />}
          onClick={handleExport}
          size="small"
        >
          Export CSV
        </Button>
      </Box>

      {/* Filters */}
      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          sx={{ minWidth: 250 }}
          placeholder="Name, ID, or Diagnosis"
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} label="Status">
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Critical">Critical</MenuItem>
            <MenuItem value="Discharged">Discharged</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Gender</InputLabel>
          <Select value={genderFilter} onChange={e => setGenderFilter(e.target.value)} label="Gender">
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Female">Female</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ flexGrow: 1 }} />

        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', color: '#666' }}>
          <FilterIcon sx={{ mr: 1, fontSize: 18 }} />
          Showing {filteredData.length} of {data.length} records
        </Typography>
      </Box>

      {/* Table */}
      <TableContainer sx={{ maxHeight: 500 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>
                <TableSortLabel
                  active={orderBy === 'id'}
                  direction={orderBy === 'id' ? order : 'asc'}
                  onClick={() => handleRequestSort('id')}
                >
                  Patient ID
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>
                <TableSortLabel
                  active={orderBy === 'name'}
                  direction={orderBy === 'name' ? order : 'asc'}
                  onClick={() => handleRequestSort('name')}
                >
                  Name
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }} align="center">
                <TableSortLabel
                  active={orderBy === 'age'}
                  direction={orderBy === 'age' ? order : 'asc'}
                  onClick={() => handleRequestSort('age')}
                >
                  Age
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>Gender</TableCell>
              <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>Diagnosis</TableCell>
              <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>
                <TableSortLabel
                  active={orderBy === 'admissionDate'}
                  direction={orderBy === 'admissionDate' ? order : 'asc'}
                  onClick={() => handleRequestSort('admissionDate')}
                >
                  Admission Date
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }} align="center">
                Status
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map(patient => (
              <TableRow key={patient.id} hover sx={{ cursor: 'pointer' }}>
                <TableCell sx={{ fontWeight: 600, color: '#1976d2' }}>{patient.id}</TableCell>
                <TableCell>{patient.name}</TableCell>
                <TableCell align="center">{patient.age}</TableCell>
                <TableCell>{patient.gender}</TableCell>
                <TableCell>{patient.diagnosis}</TableCell>
                <TableCell>{formatDate(patient.admissionDate + 'T12:00:00Z')}</TableCell>
                <TableCell align="center">
                  <Chip
                    label={patient.status}
                    size="small"
                    color={getStatusColor(patient.status) as any}
                    sx={{ fontWeight: 600, minWidth: 90 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        rowsPerPageOptions={[10, 25, 50, 100]}
        component="div"
        count={filteredData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
};
