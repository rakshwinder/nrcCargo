import BlockIcon from '@mui/icons-material/Block';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import PaidIcon from '@mui/icons-material/Paid';
import PercentIcon from '@mui/icons-material/Percent';
import PersonOffIcon from '@mui/icons-material/PersonOff';
import TrainIcon from '@mui/icons-material/Train';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { MetricCard } from '../../components/MetricCard';
import { StatusChip } from '../../components/StatusChip';
import { masterRoutes, registrationApplications } from '../../data/mockData';

interface CustomerRow {
  id: string;
  company: string;
  category: string;
  priority: string;
  creditDays: number;
  discount: string;
  status: string;
}

const customerRows: CustomerRow[] = registrationApplications.map((application) => ({
  id: application.id,
  company: application.companyName,
  category: application.category,
  priority: application.priorityRequested ? 'Priority' : 'Non-Priority',
  creditDays: application.creditDays,
  discount: application.discountEligibility,
  status: application.status === 'Rejected' ? 'Rejected' : 'Activated',
}));

const columns: GridColDef<CustomerRow>[] = [
  { field: 'company', headerName: 'Customer', flex: 1.2, minWidth: 230 },
  { field: 'category', headerName: 'Category', flex: 0.7, minWidth: 130 },
  { field: 'priority', headerName: 'Priority', flex: 0.7, minWidth: 130 },
  { field: 'creditDays', headerName: 'Credit Days', flex: 0.6, minWidth: 120 },
  { field: 'discount', headerName: 'Discount', flex: 0.9, minWidth: 180 },
  {
    field: 'status',
    headerName: 'Status',
    flex: 0.7,
    minWidth: 130,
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
        <Button size="small" startIcon={<EditIcon />} variant="outlined">
          Edit
        </Button>
        <Button color="warning" size="small" startIcon={<BlockIcon />} variant="outlined">
          Suspend
        </Button>
      </Stack>
    ),
  },
];

export function AdminPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Admin Control Panel
        </Typography>
        <Typography color="text.secondary">
          Control customer status, credit days, discounts, blacklist rules, revenue, capacity, reports, and audit visibility.
        </Typography>
      </Box>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 4 }}>
          <MetricCard helper="Monthly booked cargo revenue" icon={PaidIcon} label="Revenue" value="NGN 248.6M" />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <MetricCard helper="Across active train schedules" icon={TrainIcon} label="Capacity" value="82%" />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <MetricCard helper="Discount matrix changes this week" icon={PercentIcon} label="Discount Overrides" value="14" />
        </Grid>
      </Grid>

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
                <Typography variant="h6">Customer Governance</Typography>
                <Typography color="text.secondary" variant="body2">
                  Edit priority status, credit days, discount structure, suspension, and blacklist controls.
                </Typography>
              </Box>
              <Button startIcon={<DownloadIcon />} variant="contained">
                Export Report
              </Button>
            </Stack>
            <Box sx={{ height: 430 }}>
              <DataGrid columns={columns} disableRowSelectionOnClick getRowId={(row) => row.id} rows={customerRows} />
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, xl: 4 }}>
          <Stack spacing={3}>
            <Paper sx={{ p: 3 }}>
              <Typography gutterBottom variant="h6">
                Quick Edit
              </Typography>
              <Stack spacing={2}>
                <TextField defaultValue="Atlantic Multi-modal Ltd" fullWidth label="Customer" select>
                  {customerRows.map((customer) => (
                    <MenuItem key={customer.id} value={customer.company}>
                      {customer.company}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField defaultValue="Priority" fullWidth label="Priority Status" select>
                  <MenuItem value="Priority">Priority</MenuItem>
                  <MenuItem value="Non-Priority">Non-Priority</MenuItem>
                </TextField>
                <TextField defaultValue="30" fullWidth label="Credit Days" />
                <TextField defaultValue="Tier 2 - Strategic" fullWidth label="Discount Structure" />
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                  <Button startIcon={<EditIcon />} variant="contained">
                    Save
                  </Button>
                  <Button color="secondary" startIcon={<PersonOffIcon />} variant="outlined">
                    Blacklist
                  </Button>
                </Stack>
              </Stack>
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography gutterBottom variant="h6">
                Train Capacity Dashboard
              </Typography>
              <Stack spacing={2}>
                {masterRoutes.slice(0, 3).map((route) => {
                  const utilization = Math.round((route.bookedCapacity / route.dailyCapacity) * 100);

                  return (
                    <Stack key={route.id} spacing={1}>
                      <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                        <Typography sx={{ fontWeight: 800 }}>{route.route}</Typography>
                        <Typography color="text.secondary">{utilization}%</Typography>
                      </Stack>
                      <LinearProgress value={utilization} variant="determinate" />
                    </Stack>
                  );
                })}
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
