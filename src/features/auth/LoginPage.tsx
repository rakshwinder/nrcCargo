import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LoginIcon from '@mui/icons-material/Login';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link as RouterLink, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { demoUsers } from '../../data/mockData';
import type { Role } from '../../types/domain';

const roleDescriptions: Record<Role, string> = {
  'facilitator-priority': 'Create bookings with approved credit terms and discounts.',
  'facilitator-standard': 'Create bookings with mandatory payment before confirmation.',
  'district-supervisor': 'Review applications and bookings before forwarding to HQ.',
  'hq-director': 'Give final approvals, modify terms, and oversee governance.',
  'port-operations': 'Validate operations, assign wagons, train numbers, and departure.',
  'finance-admin': 'Manage payments, reports, masters, customers, and audit logs.',
};

export function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return <Navigate replace to="/dashboard" />;
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', py: { xs: 3, md: 6 } }}>
      <Container maxWidth="lg">
        <Button
          component={RouterLink}
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 3 }}
          to="/"
          variant="text"
        >
          Back to landing
        </Button>
        <Stack spacing={1} sx={{ mb: 4 }}>
          <Typography component="h1" variant="h3">
            Unified NRC e-Cargo Login
          </Typography>
          <Typography color="text.secondary" variant="h6">
            Select any demo role to enter the correct dashboard and permissions.
          </Typography>
        </Stack>

        <Grid container spacing={2.5}>
          {demoUsers.map((demoUser) => (
            <Grid key={demoUser.id} size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={1}>
                    <Typography color="primary.main" sx={{ fontWeight: 800 }}>
                      {demoUser.roleLabel}
                    </Typography>
                    <Typography variant="h6">{demoUser.name}</Typography>
                    <Typography color="text.secondary">{demoUser.company}</Typography>
                    <Typography color="text.secondary" variant="body2">
                      {roleDescriptions[demoUser.role]}
                    </Typography>
                  </Stack>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2 }}>
                  <Button
                    fullWidth
                    onClick={() => {
                      login(demoUser.role);
                      navigate('/dashboard');
                    }}
                    startIcon={<LoginIcon />}
                    variant="contained"
                  >
                    Login as {demoUser.name.split(' ')[0]}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
