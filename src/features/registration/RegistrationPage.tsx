import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DownloadIcon from '@mui/icons-material/Download';
import SaveIcon from '@mui/icons-material/Save';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { zodResolver } from '@hookform/resolvers/zod';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { StatusChip } from '../../components/StatusChip';
import { TimelinePanel } from '../../components/TimelinePanel';
import { useAuth } from '../../context/AuthContext';
import { registrationApplications, registrationTimeline } from '../../data/mockData';
import type { RegistrationApplication } from '../../types/domain';

const registrationSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  registeredAddress: z.string().min(8, 'Registered address is required'),
  cacNumber: z.string().min(4, 'CAC number is required'),
  mode: z.string().min(1, 'Mode of operations is required'),
  pocName: z.string().min(2, 'POC name is required'),
  pocEmail: z.string().email('Valid email is required'),
  countryCode: z.string().min(2, 'Country code is required'),
  phone: z.string().min(7, 'Contact number is required'),
  clearance: z.boolean(),
  loading: z.boolean(),
  documentation: z.boolean(),
  multimodal: z.boolean(),
});

type RegistrationForm = z.infer<typeof registrationSchema>;

const columns: GridColDef<RegistrationApplication>[] = [
  { field: 'id', headerName: 'Application', flex: 0.8, minWidth: 140 },
  { field: 'companyName', headerName: 'Company', flex: 1.2, minWidth: 220 },
  { field: 'cacNumber', headerName: 'CAC', flex: 0.8, minWidth: 130 },
  { field: 'category', headerName: 'Category', flex: 0.7, minWidth: 120 },
  {
    field: 'status',
    headerName: 'Status',
    flex: 0.8,
    minWidth: 150,
    renderCell: (params) => <StatusChip label={String(params.value)} />,
  },
  {
    field: 'creditThreshold',
    headerName: 'Credit',
    flex: 0.8,
    minWidth: 140,
    valueFormatter: (value) => `NGN ${Number(value).toLocaleString()}`,
  },
];

export function RegistrationPage() {
  const { user } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<RegistrationForm>({
    defaultValues: {
      clearance: true,
      documentation: true,
      loading: false,
      multimodal: false,
    },
    resolver: zodResolver(registrationSchema),
  });

  const canReview = user?.role === 'district-supervisor' || user?.role === 'hq-director';
  const reviewRows = useMemo(() => registrationApplications, []);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Cargo Facilitator Registration
        </Typography>
        <Typography color="text.secondary">
          Capture company details, service scope, POC information, and mandatory documents.
        </Typography>
      </Box>

      <Paper
        component="form"
        onSubmit={handleSubmit(() => setSubmitted(true))}
        sx={{ p: 3 }}
      >
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="Company Name"
              {...register('companyName')}
              error={Boolean(errors.companyName)}
              helperText={errors.companyName?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              label="CAC Number"
              {...register('cacNumber')}
              error={Boolean(errors.cacNumber)}
              helperText={errors.cacNumber?.message}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Registered Address"
              {...register('registeredAddress')}
              error={Boolean(errors.registeredAddress)}
              helperText={errors.registeredAddress?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="Mode of Operations"
              select
              {...register('mode')}
              defaultValue=""
              error={Boolean(errors.mode)}
              helperText={errors.mode?.message}
            >
              <MenuItem value="Containerized">Containerized</MenuItem>
              <MenuItem value="Non-Containerized">Non-Containerized</MenuItem>
            </TextField>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="POC Name"
              {...register('pocName')}
              error={Boolean(errors.pocName)}
              helperText={errors.pocName?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              label="POC Email"
              {...register('pocEmail')}
              error={Boolean(errors.pocEmail)}
              helperText={errors.pocEmail?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <TextField
              fullWidth
              label="Country Code"
              placeholder="+234"
              {...register('countryCode')}
              error={Boolean(errors.countryCode)}
              helperText={errors.countryCode?.message}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 9 }}>
            <TextField
              fullWidth
              label="POC Contact Number"
              {...register('phone')}
              error={Boolean(errors.phone)}
              helperText={errors.phone?.message}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography gutterBottom sx={{ fontWeight: 800 }}>
              Services Provided
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 0, sm: 2 }}>
              <FormControlLabel control={<Checkbox {...register('clearance')} />} label="Clearance" />
              <FormControlLabel
                control={<Checkbox {...register('loading')} />}
                label="Loading/Offloading"
              />
              <FormControlLabel
                control={<Checkbox {...register('documentation')} />}
                label="Documentation"
              />
              <FormControlLabel control={<Checkbox {...register('multimodal')} />} label="Multi-modal" />
            </Stack>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
              {['CAC Certificate', 'Company Profile', 'Tax Certificate'].map((document) => (
                <Button
                  key={document}
                  component="label"
                  startIcon={<CloudUploadIcon />}
                  variant="outlined"
                >
                  {document}
                  <input hidden type="file" />
                </Button>
              ))}
            </Stack>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button startIcon={<SaveIcon />} type="submit" variant="contained">
                Submit Registration
              </Button>
              <Button startIcon={<VisibilityIcon />} variant="outlined">
                View Uploaded Documents
              </Button>
              <Button startIcon={<CloudUploadIcon />} variant="text">
                Re-upload Document
              </Button>
            </Stack>
            {submitted ? (
              <Typography color="success.main" sx={{ mt: 2 }}>
                Demo submission saved. District supervisor review has been queued.
              </Typography>
            ) : null}
          </Grid>
        </Grid>
      </Paper>

      {canReview ? (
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
                  <Typography variant="h6">District / HQ Review Queue</Typography>
                  <Typography color="text.secondary" variant="body2">
                    Duplicate CAC, blacklist, and incomplete-document checks are visible here.
                  </Typography>
                </Box>
                <Button startIcon={<DownloadIcon />} variant="outlined">
                  Download Application
                </Button>
              </Stack>
              <Box sx={{ height: 360 }}>
                <DataGrid
                  columns={columns}
                  disableRowSelectionOnClick
                  getRowId={(row) => row.id}
                  rows={reviewRows}
                />
              </Box>
            </Paper>
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }}>
            <TimelinePanel events={registrationTimeline} title="Registration Timeline" />
          </Grid>
        </Grid>
      ) : null}
    </Stack>
  );
}
