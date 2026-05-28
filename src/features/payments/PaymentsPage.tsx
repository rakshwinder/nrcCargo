import CreditScoreIcon from '@mui/icons-material/CreditScore';
import LinkIcon from '@mui/icons-material/Link';
import PaidIcon from '@mui/icons-material/Paid';
import SyncIcon from '@mui/icons-material/Sync';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { MetricCard } from '../../components/MetricCard';
import { StatusChip } from '../../components/StatusChip';
import { bookings } from '../../data/mockData';

interface PaymentRow {
  id: string;
  customer: string;
  invoice: string;
  paymentMode: string;
  amount: number;
  status: string;
  creditDays: number;
}

const paymentRows: PaymentRow[] = bookings.map((booking, index) => ({
  id: booking.id,
  customer: booking.customer,
  invoice: `INV-${2600 + index}`,
  paymentMode: booking.paymentMode,
  amount: booking.estimatedCharge,
  status:
    booking.paymentMode === 'Immediate'
      ? 'Pending'
      : booking.paymentMode === 'Hybrid'
        ? 'Partial'
        : 'Confirmed',
  creditDays: booking.creditDays,
}));

const columns: GridColDef<PaymentRow>[] = [
  { field: 'invoice', headerName: 'Invoice', flex: 0.7, minWidth: 130 },
  { field: 'customer', headerName: 'Customer', flex: 1.1, minWidth: 220 },
  { field: 'paymentMode', headerName: 'Mode', flex: 0.7, minWidth: 130 },
  {
    field: 'amount',
    headerName: 'Amount',
    flex: 0.8,
    minWidth: 150,
    valueFormatter: (value) => `NGN ${Number(value).toLocaleString()}`,
  },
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
    flex: 1.1,
    minWidth: 260,
    sortable: false,
    renderCell: () => (
      <Stack direction="row" spacing={1}>
        <Button size="small" startIcon={<LinkIcon />} variant="outlined">
          Link
        </Button>
        <Button size="small" startIcon={<SyncIcon />} variant="contained">
          Reconcile
        </Button>
      </Stack>
    ),
  },
];

export function PaymentsPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Payment Management
        </Typography>
        <Typography color="text.secondary">
          Invoice generation, payment link enforcement, credit governance, hybrid payment, reminders, and reconciliation.
        </Typography>
      </Box>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 4 }}>
          <MetricCard
            helper="Payment link required before confirmation"
            icon={PaidIcon}
            label="Non-Priority"
            value="NGN 1.85M"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <MetricCard
            helper="Bookings proceed under approved credit terms"
            icon={CreditScoreIcon}
            label="Priority Credit"
            value="NGN 12.45M"
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <MetricCard
            helper="Partial advance and remaining credit"
            icon={SyncIcon}
            label="Hybrid"
            value="NGN 2.52M"
          />
        </Grid>
      </Grid>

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
            <Typography variant="h6">Invoice and Payment Queue</Typography>
            <Typography color="text.secondary" variant="body2">
              Non-priority payment links, priority credit thresholds, hybrid advances, and auto-reconciliation status.
            </Typography>
          </Box>
          <Button startIcon={<PaidIcon />} variant="contained">
            Generate Invoice
          </Button>
        </Stack>
        <Box sx={{ height: 420 }}>
          <DataGrid columns={columns} disableRowSelectionOnClick getRowId={(row) => row.invoice} rows={paymentRows} />
        </Box>
      </Paper>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Scenario A</Typography>
            <Typography color="text.secondary" gutterBottom>
              Non-priority customer
            </Typography>
            <Typography>
              Invoice generated, payment link mandatory, booking confirmed after successful payment.
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Scenario B</Typography>
            <Typography color="text.secondary" gutterBottom>
              Priority customer
            </Typography>
            <Typography gutterBottom>
              Credit terms applied with outstanding balance and threshold checks.
            </Typography>
            <LinearProgress value={66} variant="determinate" />
            <Typography color="text.secondary" sx={{ mt: 1 }} variant="body2">
              NGN 6.6M used of NGN 10M credit threshold.
            </Typography>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">Scenario C</Typography>
            <Typography color="text.secondary" gutterBottom>
              Hybrid payment
            </Typography>
            <Typography>
              Partial advance is reconciled immediately; remaining balance follows approved credit terms.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
