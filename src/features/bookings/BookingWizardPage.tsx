import AddCircleIcon from '@mui/icons-material/AddCircle';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import PreviewIcon from '@mui/icons-material/Preview';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useMemo, useState } from 'react';
import { StatusChip } from '../../components/StatusChip';
import { TimelinePanel } from '../../components/TimelinePanel';
import { bookingTimeline, masterRoutes } from '../../data/mockData';

const steps = [
  'Date',
  'Route',
  'Cargo',
  'Documents',
  'Draft',
  'Compliance',
];

const mandatoryDocuments = [
  'Bill of Lading',
  'Packing List',
  'Invoice',
  'Radiation Certificate',
  'Customs Clearance',
];

export function BookingWizardPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [bookingDate, setBookingDate] = useState('2026-05-30');
  const [routeId, setRouteId] = useState(masterRoutes[1].id);
  const [cargoMode, setCargoMode] = useState('Containerized');
  const [containerMix, setContainerMix] = useState('4 x 20ft, 2 x 40ft');
  const [commodity, setCommodity] = useState('Processed food');
  const [grossWeight, setGrossWeight] = useState('128');
  const [hazardous, setHazardous] = useState(false);
  const [compliance, setCompliance] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedRoute = useMemo(
    () => masterRoutes.find((route) => route.id === routeId) ?? masterRoutes[0],
    [routeId],
  );
  const utilization = Math.round((selectedRoute.bookedCapacity / selectedRoute.dailyCapacity) * 100);
  const unavailable = selectedRoute.maintenanceBlock || utilization >= 100;
  const estimatedFreight = selectedRoute.baseRate * Math.max(Number(grossWeight) / 24, 1);
  const discount = hazardous ? 0 : 5;
  const total = Math.round(estimatedFreight * (1 - discount / 100));

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      setSubmitted(true);
      return;
    }
    setActiveStep((current) => current + 1);
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography component="h1" variant="h4">
          Capacity-Linked Booking Wizard
        </Typography>
        <Typography color="text.secondary">
          Create a booking with route capacity validation, cargo details, documents, draft preview, and NRC policy confirmation.
        </Typography>
      </Box>

      <Paper sx={{ p: 3 }}>
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((step) => (
            <Step key={step}>
              <StepLabel>{step}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === 0 ? (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 5 }}>
              <TextField
                fullWidth
                label="Booking Date"
                onChange={(event) => setBookingDate(event.target.value)}
                type="date"
                value={bookingDate}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Paper sx={{ bgcolor: 'primary.light', p: 2 }}>
                <Typography sx={{ fontWeight: 800 }}>Available train slots</Typography>
                <Typography color="text.secondary">
                  07:45, 13:15, 18:30. Capacity checks include train slots, route capacity, existing bookings, and maintenance blocks.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        ) : null}

        {activeStep === 1 ? (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Route"
                onChange={(event) => setRouteId(event.target.value)}
                select
                value={routeId}
              >
                {masterRoutes.map((route) => (
                  <MenuItem key={route.id} value={route.id}>
                    {route.route}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <Typography sx={{ fontWeight: 800 }}>Route capacity:</Typography>
                  <StatusChip label={unavailable ? 'Waitlisted' : 'Submitted'} />
                </Stack>
                <Typography color="text.secondary">
                  {selectedRoute.bookedCapacity} of {selectedRoute.dailyCapacity} slots booked.{' '}
                  {unavailable ? 'No slots available. Customer can join waitlist.' : 'Slots available for submission.'}
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        ) : null}

        {activeStep === 2 ? (
          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                fullWidth
                label="Cargo Mode"
                onChange={(event) => setCargoMode(event.target.value)}
                select
                value={cargoMode}
              >
                <MenuItem value="Containerized">Containerized</MenuItem>
                <MenuItem value="Non-Containerized">Non-Containerized</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                fullWidth
                label="Container Mix"
                onChange={(event) => setContainerMix(event.target.value)}
                value={containerMix}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                fullWidth
                label="Gross Weight (tons)"
                onChange={(event) => setGrossWeight(event.target.value)}
                type="number"
                value={grossWeight}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                label="Commodity Type"
                onChange={(event) => setCommodity(event.target.value)}
                value={commodity}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={hazardous}
                    onChange={(event) => setHazardous(event.target.checked)}
                  />
                }
                label="Hazardous Cargo"
              />
              <Typography color="text.secondary" variant="body2">
                Hazardous cargo requires a compliance document before submission.
              </Typography>
            </Grid>
          </Grid>
        ) : null}

        {activeStep === 3 ? (
          <Stack spacing={2}>
            <Typography sx={{ fontWeight: 800 }}>Mandatory Document Upload</Typography>
            <Grid container spacing={1.5}>
              {mandatoryDocuments.map((document) => (
                <Grid key={document} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Button component="label" fullWidth startIcon={<CloudUploadIcon />} variant="outlined">
                    {document}
                    <input hidden type="file" />
                  </Button>
                </Grid>
              ))}
              {hazardous ? (
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Button component="label" fullWidth startIcon={<CloudUploadIcon />} variant="outlined">
                    Hazardous Compliance
                    <input hidden type="file" />
                  </Button>
                </Grid>
              ) : null}
            </Grid>
          </Stack>
        ) : null}

        {activeStep === 4 ? (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={1.5}>
                <Typography variant="h6">Draft Booking Itinerary</Typography>
                <Divider />
                <Typography>Booking date: {bookingDate}</Typography>
                <Typography>Route: {selectedRoute.route}</Typography>
                <Typography>Cargo: {cargoMode} - {containerMix}</Typography>
                <Typography>Commodity: {commodity}</Typography>
                <Typography>Gross weight: {grossWeight} tons</Typography>
                <Typography>Hazardous cargo: {hazardous ? 'Yes' : 'No'}</Typography>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Paper sx={{ bgcolor: 'background.default', p: 2 }}>
                <Stack spacing={1}>
                  <Typography variant="h6">Estimated Freight</Typography>
                  <Typography>Freight charge: NGN {Math.round(estimatedFreight).toLocaleString()}</Typography>
                  <Typography>Applied discount: {discount}%</Typography>
                  <Typography>Credit terms: Subject to customer type</Typography>
                  <Typography sx={{ fontWeight: 900 }}>Estimated total: NGN {total.toLocaleString()}</Typography>
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        ) : null}

        {activeStep === 5 ? (
          <Stack spacing={2}>
            <Typography variant="h6">Compliance Confirmation</Typography>
            <FormControlLabel
              control={
                <Checkbox
                  checked={compliance}
                  onChange={(event) => setCompliance(event.target.checked)}
                />
              }
              label="I confirm compliance with NRC Fair Cargo Policy."
            />
            {submitted ? (
              <Typography color="success.main" sx={{ fontWeight: 800 }}>
                Booking submitted. Cargo review notification has been queued.
              </Typography>
            ) : null}
          </Stack>
        ) : null}

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={() => setActiveStep((current) => current - 1)}
            variant="outlined"
          >
            Back
          </Button>
          <Button
            disabled={activeStep === steps.length - 1 && !compliance}
            onClick={handleNext}
            startIcon={activeStep >= 4 ? <DoneAllIcon /> : <AddCircleIcon />}
            variant="contained"
          >
            {activeStep === steps.length - 1 ? 'Submit Booking' : 'Continue'}
          </Button>
          <Button startIcon={<PreviewIcon />} variant="text">
            Preview
          </Button>
        </Stack>
      </Paper>

      <TimelinePanel events={bookingTimeline} title="Booking Timeline Reference" />
    </Stack>
  );
}
