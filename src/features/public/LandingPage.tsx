import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ContactSupportIcon from '@mui/icons-material/ContactSupport';
import TrainIcon from '@mui/icons-material/Train';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink } from 'react-router-dom';
import heroImage from '../../assets/nrc-cargo-hero.png';

const policyHighlights = [
  'Transparent fair cargo policy enforcement',
  'Capacity-linked rail booking and waitlist controls',
  'Multi-level review from district to NRC HQ',
  'Payment governance for cash, credit, and hybrid terms',
];

const faqs = [
  {
    question: 'Who can register?',
    answer: 'Cargo facilitators handling clearance, documentation, loading, offloading, or multi-modal cargo services.',
  },
  {
    question: 'When is payment required?',
    answer: 'Non-priority customers pay before confirmation. Priority customers can use approved credit terms.',
  },
  {
    question: 'How is AWB issued?',
    answer: 'AWB is generated after HQ approval, payment checks, and port operations validation are complete.',
  },
];

export function LandingPage() {
  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Box
        sx={{
          backgroundImage: `linear-gradient(90deg, rgba(10, 37, 27, 0.88), rgba(10, 37, 27, 0.46)), url(${heroImage})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          color: 'common.white',
          minHeight: { xs: 650, md: 680 },
          pb: { xs: 8, md: 10 },
          pt: { xs: 3, md: 4 },
        }}
      >
        <Container maxWidth="xl">
          <Stack
            direction="row"
            sx={{
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: { xs: 8, md: 13 },
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Stack
                sx={{
                  alignItems: 'center',
                  bgcolor: 'rgba(255,255,255,0.14)',
                  border: '1px solid rgba(255,255,255,0.28)',
                  borderRadius: 2,
                  height: 44,
                  justifyContent: 'center',
                  width: 44,
                }}
              >
                <TrainIcon />
              </Stack>
              <Box>
                <Typography variant="h6">NRC e-Cargo</Typography>
                <Typography sx={{ opacity: 0.8 }} variant="body2">
                  Operations Platform
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button color="inherit" component={RouterLink} to="/login" variant="outlined">
                Login
              </Button>
              <Button component={RouterLink} to="/register" variant="contained">
                Register
              </Button>
            </Stack>
          </Stack>

          <Grid container spacing={5}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={3} sx={{ maxWidth: 760 }}>
                <Typography component="h1" variant="h2">
                  NRC Cargo Operations
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.84)' }} variant="h5">
                  Digitized facilitator onboarding, capacity-linked booking, approvals,
                  payment governance, port validation, and secure AWB generation.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                  <Button
                    component={RouterLink}
                    endIcon={<ArrowForwardIcon />}
                    size="large"
                    to="/login"
                    variant="contained"
                  >
                    Enter Platform
                  </Button>
                  <Button
                    color="inherit"
                    component={RouterLink}
                    size="large"
                    to="/register"
                    variant="outlined"
                  >
                    Start Onboarding
                  </Button>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ mt: { xs: -5, md: -7 }, pb: 8 }}>
        <Grid container spacing={3}>
          {policyHighlights.map((item) => (
            <Grid key={item} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Paper sx={{ height: '100%', p: 3 }}>
                <Stack spacing={2}>
                  <CheckCircleIcon color="primary" />
                  <Typography sx={{ fontWeight: 800 }}>{item}</Typography>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3} sx={{ mt: 4 }}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper sx={{ p: 3 }}>
              <Stack spacing={3}>
                <Typography variant="h5">FAQ</Typography>
                {faqs.map((faq) => (
                  <Box key={faq.question}>
                    <Typography sx={{ fontWeight: 800 }}>{faq.question}</Typography>
                    <Typography color="text.secondary">{faq.answer}</Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3 }}>
              <Stack spacing={2}>
                <ContactSupportIcon color="secondary" />
                <Typography variant="h5">Contact Cargo Operations</Typography>
                <Typography color="text.secondary">
                  District cargo teams can review customer submissions, capacity,
                  approvals, and payment readiness inside the platform.
                </Typography>
                <Button component={RouterLink} to="/login" variant="outlined">
                  Open Demo Login
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
