import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { masterRoutes } from '../../data/mockData';
import type { MasterRoute } from '../../types/domain';

const columns: GridColDef<MasterRoute>[] = [
  { field: 'id', headerName: 'Route ID', flex: 0.7, minWidth: 130 },
  { field: 'route', headerName: 'Route', flex: 1.4, minWidth: 260 },
  {
    field: 'baseRate',
    headerName: 'Base Rate',
    flex: 0.8,
    minWidth: 150,
    valueFormatter: (value) => `NGN ${Number(value).toLocaleString()}`,
  },
  { field: 'dailyCapacity', headerName: 'Daily Capacity', flex: 0.8, minWidth: 150 },
  { field: 'bookedCapacity', headerName: 'Booked', flex: 0.7, minWidth: 120 },
  {
    field: 'maintenanceBlock',
    headerName: 'Maintenance',
    flex: 0.8,
    minWidth: 140,
    valueFormatter: (value) => (value ? 'Blocked' : 'Clear'),
  },
  {
    field: 'actions',
    headerName: 'Actions',
    flex: 0.8,
    minWidth: 140,
    sortable: false,
    renderCell: () => (
      <Button size="small" startIcon={<EditIcon />} variant="outlined">
        Edit
      </Button>
    ),
  },
];

const masters = [
  'Customer Master',
  'Route and Freight Rate Master',
  'Train Schedule Master',
  'Container Type Master',
  'Commodity Type Master',
  'Discount Matrix',
  'Payment Threshold Matrix',
  'Policy Compliance Log',
];

export function MastersPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Master Data Structure
        </Typography>
        <Typography color="text.secondary">
          Centralized configuration for customers, routes, freight rates, capacity, commodities, discounts, payments, and compliance policy.
        </Typography>
      </Box>

      <Grid container spacing={2.5}>
        {masters.map((master) => (
          <Grid key={master} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Paper sx={{ height: '100%', p: 3 }}>
              <Typography sx={{ fontWeight: 850 }}>{master}</Typography>
              <Typography color="text.secondary" variant="body2">
                Configurable master record
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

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
            <Typography variant="h6">Route and Freight Rate Master</Typography>
            <Typography color="text.secondary" variant="body2">
              Route management is handled inside this master, including freight rates, capacity, and maintenance blocks.
            </Typography>
          </Box>
          <Button startIcon={<AddIcon />} variant="contained">
            Add Route
          </Button>
        </Stack>
        <Box sx={{ height: 410 }}>
          <DataGrid columns={columns} disableRowSelectionOnClick getRowId={(row) => row.id} rows={masterRoutes} />
        </Box>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography gutterBottom variant="h6">
          Capacity Allocation Snapshot
        </Typography>
        <Grid container spacing={2}>
          {masterRoutes.map((route) => {
            const utilization = Math.round((route.bookedCapacity / route.dailyCapacity) * 100);

            return (
              <Grid key={route.id} size={{ xs: 12, md: 6 }}>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                    <Typography sx={{ fontWeight: 800 }}>{route.route}</Typography>
                    <Typography color="text.secondary">{utilization}%</Typography>
                  </Stack>
                  <LinearProgress
                    color={route.maintenanceBlock ? 'secondary' : 'primary'}
                    value={utilization}
                    variant="determinate"
                  />
                </Stack>
              </Grid>
            );
          })}
        </Grid>
      </Paper>
    </Stack>
  );
}
