import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import PaidIcon from '@mui/icons-material/Paid';
import PercentIcon from '@mui/icons-material/Percent';
import TrainIcon from '@mui/icons-material/Train';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { Link as RouterLink } from 'react-router-dom';
import { MetricCard } from '../../components/MetricCard';
import { StatusChip } from '../../components/StatusChip';
import { useAuth } from '../../context/AuthContext';
import {
  bookings,
  dashboardMetrics,
  masterRoutes,
  registrationApplications,
} from '../../data/mockData';
import type { Booking, RegistrationApplication } from '../../types/domain';

const bookingColumns: GridColDef<Booking>[] = [
  { field: 'id', headerName: 'Booking', minWidth: 145, flex: 0.8 },
  { field: 'customer', headerName: 'Customer', minWidth: 210, flex: 1.1 },
  { field: 'route', headerName: 'Route', minWidth: 210, flex: 1.1 },
  {
    field: 'status',
    headerName: 'Status',
    minWidth: 150,
    flex: 0.7,
    renderCell: (params) => <StatusChip label={String(params.value)} />,
  },
  {
    field: 'estimatedCharge',
    headerName: 'Charge',
    minWidth: 150,
    flex: 0.7,
    valueFormatter: (value) => `NGN ${Number(value).toLocaleString()}`,
  },
];

const applicationColumns: GridColDef<RegistrationApplication>[] = [
  { field: 'id', headerName: 'Application', minWidth: 145, flex: 0.8 },
  { field: 'companyName', headerName: 'Company', minWidth: 220, flex: 1.1 },
  { field: 'category', headerName: 'Category', minWidth: 130, flex: 0.7 },
  {
    field: 'status',
    headerName: 'Status',
    minWidth: 150,
    flex: 0.7,
    renderCell: (params) => <StatusChip label={String(params.value)} />,
  },
];

const metricIcons = [AssignmentTurnedInIcon, TrainIcon, PercentIcon, PaidIcon];

function RoleActions() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const roleContent = {
    'facilitator-priority': {
      title: 'Priority Facilitator Workspace',
      description: 'Create capacity-checked bookings, use credit terms, and track AWB status.',
      action: 'Create Booking',
      path: '/bookings/new',
    },
    'facilitator-standard': {
      title: 'Non-Priority Facilitator Workspace',
      description: 'Create bookings, upload mandatory documents, and pay invoices before confirmation.',
      action: 'Create Booking',
      path: '/bookings/new',
    },
    'district-supervisor': {
      title: 'District Review Workspace',
      description: 'Verify applications, mark priority customers, assign discounts, and forward to HQ.',
      action: 'Open Approvals',
      path: '/approvals',
    },
    'hq-director': {
      title: 'HQ Final Approval Workspace',
      description: 'Approve, reject, send back, and modify credit, discount, and customer categories.',
      action: 'Open Approvals',
      path: '/approvals',
    },
    'port-operations': {
      title: 'Port Validation Workspace',
      description: 'Assign wagon numbers, train numbers, departure time, and loading yard.',
      action: 'Validate Bookings',
      path: '/port-operations',
    },
    'finance-admin': {
      title: 'Finance and Admin Workspace',
      description: 'Govern payments, credit thresholds, blacklist controls, revenue, and audit logs.',
      action: 'Open Admin',
      path: '/admin',
    },
  }[user.role];

  return (
    <Paper sx={{ p: 3 }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography variant="h5">{roleContent.title}</Typography>
          <Typography color="text.secondary">{roleContent.description}</Typography>
        </Box>
        <Button component={RouterLink} to={roleContent.path} variant="contained">
          {roleContent.action}
        </Button>
      </Stack>
    </Paper>
  );
}

export function DashboardPage() {
  const { user } = useAuth();

  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Operations Dashboard
        </Typography>
        <Typography color="text.secondary">
          Live mock view for {user?.roleLabel}: onboarding, approvals, capacity, payments, and dispatch.
        </Typography>
      </Box>

      <Grid container spacing={2.5}>
        {dashboardMetrics.map((metric, index) => (
          <Grid key={metric.label} size={{ xs: 12, sm: 6, lg: 3 }}>
            <MetricCard {...metric} icon={metricIcons[index]} />
          </Grid>
        ))}
      </Grid>

      <RoleActions />

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper sx={{ p: 3 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                mb: 2,
              }}
            >
              <Box>
                <Typography variant="h6">Active Bookings</Typography>
                <Typography color="text.secondary" variant="body2">
                  Current booking workflow across cargo review, payment, port validation, and AWB.
                </Typography>
              </Box>
              <Button component={RouterLink} to="/bookings/new" variant="outlined">
                New Booking
              </Button>
            </Stack>
            <Box sx={{ height: 388 }}>
              <DataGrid
                columns={bookingColumns}
                disableRowSelectionOnClick
                getRowId={(row) => row.id}
                rows={bookings}
              />
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 2 }}>
              <FactCheckIcon color="primary" />
              <Typography variant="h6">Application Queue</Typography>
            </Stack>
            <Box sx={{ height: 388 }}>
              <DataGrid
                columns={applicationColumns}
                disableColumnMenu
                disableRowSelectionOnClick
                getRowId={(row) => row.id}
                rows={registrationApplications}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Typography gutterBottom variant="h6">
          Route Capacity Today
        </Typography>
        <Grid container spacing={2}>
          {masterRoutes.map((route) => {
            const utilization = Math.round((route.bookedCapacity / route.dailyCapacity) * 100);

            return (
              <Grid key={route.id} size={{ xs: 12, md: 6 }}>
                <Stack spacing={1.2}>
                  <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                    <Typography sx={{ fontWeight: 800 }}>{route.route}</Typography>
                    <Typography color="text.secondary">{utilization}%</Typography>
                  </Stack>
                  <LinearProgress
                    color={route.maintenanceBlock ? 'secondary' : utilization > 85 ? 'warning' : 'primary'}
                    value={utilization}
                    variant="determinate"
                  />
                  <Typography color="text.secondary" variant="body2">
                    {route.bookedCapacity} of {route.dailyCapacity} route slots booked
                    {route.maintenanceBlock ? ' - maintenance block active' : ''}
                  </Typography>
                </Stack>
              </Grid>
            );
          })}
        </Grid>
      </Paper>
    </Stack>
  );
}
