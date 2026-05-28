import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EditIcon from '@mui/icons-material/Edit';
import ForwardIcon from '@mui/icons-material/Forward';
import ReplyIcon from '@mui/icons-material/Reply';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { useState } from 'react';
import { StatusChip } from '../../components/StatusChip';
import { TimelinePanel } from '../../components/TimelinePanel';
import { useAuth } from '../../context/AuthContext';
import {
  bookingTimeline,
  bookings,
  registrationApplications,
  registrationTimeline,
} from '../../data/mockData';
import type { Booking, RegistrationApplication } from '../../types/domain';

export function ApprovalsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState(0);

  const applicationColumns: GridColDef<RegistrationApplication>[] = [
    { field: 'id', headerName: 'Application', flex: 0.7, minWidth: 145 },
    { field: 'companyName', headerName: 'Company', flex: 1.1, minWidth: 230 },
    { field: 'cacNumber', headerName: 'CAC', flex: 0.7, minWidth: 130 },
    { field: 'category', headerName: 'Category', flex: 0.7, minWidth: 130 },
    {
      field: 'status',
      headerName: 'Status',
      flex: 0.7,
      minWidth: 150,
      renderCell: (params) => <StatusChip label={String(params.value)} />,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1.1,
      minWidth: 260,
      sortable: false,
      renderCell: () => (
        <Stack direction="row" spacing={1}>
          <Button size="small" startIcon={<CheckCircleIcon />} variant="contained">
            Approve
          </Button>
          <Button color="warning" size="small" startIcon={<ReplyIcon />} variant="outlined">
            Send Back
          </Button>
        </Stack>
      ),
    },
  ];

  const bookingColumns: GridColDef<Booking>[] = [
    { field: 'id', headerName: 'Booking', flex: 0.7, minWidth: 145 },
    { field: 'customer', headerName: 'Customer', flex: 1.1, minWidth: 230 },
    { field: 'route', headerName: 'Route', flex: 1, minWidth: 210 },
    {
      field: 'status',
      headerName: 'Status',
      flex: 0.7,
      minWidth: 150,
      renderCell: (params) => <StatusChip label={String(params.value)} />,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1.2,
      minWidth: 300,
      sortable: false,
      renderCell: () => (
        <Stack direction="row" spacing={1}>
          <Button size="small" startIcon={<ForwardIcon />} variant="contained">
            Forward
          </Button>
          <Button size="small" startIcon={<EditIcon />} variant="outlined">
            Modify
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Multi-Level Approvals
        </Typography>
        <Typography color="text.secondary">
          {user?.role === 'hq-director'
            ? 'HQ final approval for registrations, bookings, payment terms, discounts, and priority status.'
            : 'District supervisor review for documents, customer category, credit, discount, and booking readiness.'}
        </Typography>
      </Box>

      <Paper sx={{ p: 2 }}>
        <Tabs onChange={(_, value: number) => setTab(value)} value={tab}>
          <Tab label="Registration Applications" />
          <Tab label="Booking Applications" />
        </Tabs>
      </Paper>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, xl: 8 }}>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={2}
                sx={{
                  alignItems: { xs: 'flex-start', md: 'center' },
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Typography variant="h6">
                    {tab === 0 ? 'Application Review Queue' : 'Booking Review Queue'}
                  </Typography>
                  <Typography color="text.secondary" variant="body2">
                    View, download, modify, approve, reject, or send back with comments.
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  <Button startIcon={<CheckCircleIcon />} variant="contained">
                    Bulk Approve
                  </Button>
                  <Button startIcon={<ReplyIcon />} variant="outlined">
                    Send Back
                  </Button>
                </Stack>
              </Stack>
              <Box sx={{ height: 430 }}>
                {tab === 0 ? (
                  <DataGrid
                    columns={applicationColumns}
                    disableRowSelectionOnClick
                    getRowId={(row) => row.id}
                    rows={registrationApplications}
                  />
                ) : (
                  <DataGrid
                    columns={bookingColumns}
                    disableRowSelectionOnClick
                    getRowId={(row) => row.id}
                    rows={bookings}
                  />
                )}
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, xl: 4 }}>
          <Stack spacing={3}>
            <Paper sx={{ p: 3 }}>
              <Typography gutterBottom variant="h6">
                Decision Controls
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField defaultValue="Priority" fullWidth label="Priority Status" select>
                    <MenuItem value="Priority">Priority</MenuItem>
                    <MenuItem value="Non-Priority">Non-Priority</MenuItem>
                  </TextField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField defaultValue="Tier 2 - Strategic" fullWidth label="Discount Eligibility" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField defaultValue="10000000" fullWidth label="Credit Threshold" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField defaultValue="30" fullWidth label="Credit Days" />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Internal Remarks"
                    multiline
                    rows={4}
                    defaultValue="Documents verified. Customer category and payment governance checks completed."
                  />
                </Grid>
              </Grid>
            </Paper>
            <TimelinePanel
              events={tab === 0 ? registrationTimeline : bookingTimeline}
              title={tab === 0 ? 'Application Timeline' : 'Booking Timeline'}
            />
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
