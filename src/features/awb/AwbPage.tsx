import DownloadIcon from '@mui/icons-material/Download';
import EmailIcon from '@mui/icons-material/Email';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { StatusChip } from '../../components/StatusChip';
import { bookings } from '../../data/mockData';

const awbBooking = bookings[3];
const awbNumber = 'NRC-AWB-2026-000418';
const qrCells = Array.from({ length: 100 }, (_, index) => {
  const row = Math.floor(index / 10);
  const col = index % 10;
  return row < 2 || col < 2 || (row + col) % 3 === 0 || (row * col) % 7 === 0;
});

export function AwbPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          AWB Generation
        </Typography>
        <Typography color="text.secondary">
          Secure airway-bill style cargo document with unique number, QR code, booking reference, route, containers, payment, and departure details.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper sx={{ p: 3 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                mb: 3,
              }}
            >
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <QrCode2Icon color="primary" />
                <Box>
                  <Typography variant="h6">{awbNumber}</Typography>
                  <Typography color="text.secondary" variant="body2">
                    Booking reference {awbBooking.id}
                  </Typography>
                </Box>
              </Stack>
              <StatusChip label={awbBooking.status} />
            </Stack>

            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Box
                  aria-label="QR code preview"
                  sx={{
                    bgcolor: 'common.white',
                    border: '1px solid',
                    borderColor: 'divider',
                    display: 'grid',
                    gap: '3px',
                    gridTemplateColumns: 'repeat(10, 1fr)',
                    p: 2,
                    width: '100%',
                    maxWidth: 240,
                  }}
                >
                  {qrCells.map((filled, index) => (
                    <Box
                      key={index}
                      sx={{
                        aspectRatio: '1',
                        bgcolor: filled ? 'text.primary' : 'transparent',
                        borderRadius: 0.25,
                      }}
                    />
                  ))}
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 8 }}>
                <Stack divider={<Divider />} spacing={1.5}>
                  <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                    <Typography color="text.secondary">Customer</Typography>
                    <Typography sx={{ fontWeight: 800, textAlign: 'right' }}>
                      {awbBooking.customer}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                    <Typography color="text.secondary">Route</Typography>
                    <Typography sx={{ fontWeight: 800, textAlign: 'right' }}>
                      {awbBooking.route}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                    <Typography color="text.secondary">Containers</Typography>
                    <Typography sx={{ fontWeight: 800, textAlign: 'right' }}>
                      {awbBooking.containers}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                    <Typography color="text.secondary">Payment</Typography>
                    <Typography sx={{ fontWeight: 800, textAlign: 'right' }}>
                      {awbBooking.paymentMode}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                    <Typography color="text.secondary">Departure</Typography>
                    <Typography sx={{ fontWeight: 800, textAlign: 'right' }}>
                      {awbBooking.departure}
                    </Typography>
                  </Stack>
                </Stack>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper sx={{ p: 3 }}>
            <Typography gutterBottom variant="h6">
              Distribution
            </Typography>
            <Stack spacing={2}>
              {['Customer', 'Head of Cargo', 'NRC HQ', 'Port Operations'].map((recipient) => (
                <Stack key={recipient} direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
                  <Typography>{recipient}</Typography>
                  <StatusChip label="Confirmed" />
                </Stack>
              ))}
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
              <Button startIcon={<DownloadIcon />} variant="contained">
                Download AWB
              </Button>
              <Button startIcon={<EmailIcon />} variant="outlined">
                Email AWB
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
