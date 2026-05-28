import EventIcon from '@mui/icons-material/Event';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import ReplyIcon from '@mui/icons-material/Reply';
import TrainIcon from '@mui/icons-material/Train';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { StatusChip } from '../../components/StatusChip';
import { TimelinePanel } from '../../components/TimelinePanel';
import { bookingTimeline, bookings } from '../../data/mockData';
import type { Booking } from '../../types/domain';

const columns: GridColDef<Booking>[] = [
  { field: 'id', headerName: 'Booking', flex: 0.7, minWidth: 145 },
  { field: 'customer', headerName: 'Customer', flex: 1.1, minWidth: 220 },
  { field: 'route', headerName: 'Route', flex: 1, minWidth: 210 },
  { field: 'containers', headerName: 'Containers', flex: 1, minWidth: 180 },
  {
    field: 'status',
    headerName: 'Status',
    flex: 0.7,
    minWidth: 150,
    renderCell: (params) => <StatusChip label={String(params.value)} />,
  },
];

export function PortOperationsPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Head of Port Operations Validation
        </Typography>
        <Typography color="text.secondary">
          Validate bookings after approvals and payment checks, then assign train, wagon, yard, departure date, and departure time.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, xl: 8 }}>
          <Paper sx={{ p: 3 }}>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={2}
              sx={{
                alignItems: { xs: 'flex-start', md: 'center' },
                justifyContent: 'space-between',
                mb: 2,
              }}
            >
              <Box>
                <Typography variant="h6">Operational Clearance Queue</Typography>
                <Typography color="text.secondary" variant="body2">
                  Payment status, booking date, cargo, and route details are visible before dispatch clearance.
                </Typography>
              </Box>
              <Button startIcon={<FactCheckIcon />} variant="contained">
                Confirm Clearance
              </Button>
            </Stack>
            <Box sx={{ height: 430 }}>
              <DataGrid columns={columns} disableRowSelectionOnClick getRowId={(row) => row.id} rows={bookings} />
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, xl: 4 }}>
          <Stack spacing={3}>
            <Paper sx={{ p: 3 }}>
              <Typography gutterBottom variant="h6">
                Dispatch Assignment
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField defaultValue="TRN-APM-044" fullWidth label="Train Number" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField defaultValue="WGN-18, WGN-19" fullWidth label="Wagon Number" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField defaultValue="2026-05-31" fullWidth label="Departure Date" type="date" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField defaultValue="18:30" fullWidth label="Departure Time" type="time" />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField defaultValue="Apapa Loading Yard B" fullWidth label="Loading Yard" select>
                    <MenuItem value="Apapa Loading Yard A">Apapa Loading Yard A</MenuItem>
                    <MenuItem value="Apapa Loading Yard B">Apapa Loading Yard B</MenuItem>
                    <MenuItem value="Ebute Metta Yard">Ebute Metta Yard</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
                <Button startIcon={<TrainIcon />} variant="contained">
                  Approve
                </Button>
                <Button color="warning" startIcon={<ReplyIcon />} variant="outlined">
                  Send Back
                </Button>
              </Stack>
            </Paper>
            <Paper sx={{ p: 3 }}>
              <Stack direction="row" spacing={1.5}>
                <EventIcon color="primary" />
                <Box>
                  <Typography sx={{ fontWeight: 800 }}>Departure visibility</Typography>
                  <Typography color="text.secondary">
                    Customer, Head of Cargo, NRC HQ, and Port Operations receive departure and AWB notifications.
                  </Typography>
                </Box>
              </Stack>
            </Paper>
            <TimelinePanel events={bookingTimeline} title="Operational Timeline" />
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
