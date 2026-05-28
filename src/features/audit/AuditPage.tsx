import DownloadIcon from '@mui/icons-material/Download';
import SecurityIcon from '@mui/icons-material/Security';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { StatusChip } from '../../components/StatusChip';
import { auditEvents } from '../../data/mockData';
import type { AuditEvent } from '../../types/domain';

const columns: GridColDef<AuditEvent>[] = [
  { field: 'id', headerName: 'Audit ID', flex: 0.7, minWidth: 130 },
  { field: 'timestamp', headerName: 'Timestamp', flex: 0.9, minWidth: 170 },
  { field: 'user', headerName: 'User', flex: 0.9, minWidth: 170 },
  { field: 'module', headerName: 'Module', flex: 0.8, minWidth: 150 },
  { field: 'action', headerName: 'Action', flex: 1.2, minWidth: 230 },
  { field: 'ipAddress', headerName: 'IP Address', flex: 0.7, minWidth: 140 },
  {
    field: 'status',
    headerName: 'Status',
    flex: 0.7,
    minWidth: 130,
    renderCell: (params) => <StatusChip label={String(params.value)} />,
  },
  { field: 'change', headerName: 'Old Value -> New Value', flex: 1.4, minWidth: 260 },
];

export function AuditPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Audit and Governance
        </Typography>
        <Typography color="text.secondary">
          Every sensitive action logs user ID, timestamp, IP address, action type, old value, new value, remarks, and status.
        </Typography>
      </Box>

      <Grid container spacing={2.5}>
        {['PPP Compliance', 'Revenue Governance', 'Operational Auditing'].map((item) => (
          <Grid key={item} size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3 }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <SecurityIcon color="primary" />
                <Typography sx={{ fontWeight: 800 }}>{item}</Typography>
              </Stack>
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
            <Typography variant="h6">Compliance Trail</Typography>
            <Typography color="text.secondary" variant="body2">
              Searchable audit record for approvals, payment, customer master, and operational changes.
            </Typography>
          </Box>
          <Button startIcon={<DownloadIcon />} variant="contained">
            Export Logs
          </Button>
        </Stack>
        <Box sx={{ height: 460 }}>
          <DataGrid columns={columns} disableRowSelectionOnClick getRowId={(row) => row.id} rows={auditEvents} />
        </Box>
      </Paper>
    </Stack>
  );
}
