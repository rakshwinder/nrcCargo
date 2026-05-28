import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/Pending';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { TimelineEvent } from '../types/domain';

interface TimelinePanelProps {
  title: string;
  events: TimelineEvent[];
}

export function TimelinePanel({ title, events }: TimelinePanelProps) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography gutterBottom variant="h6">
        {title}
      </Typography>
      <Stack spacing={2}>
        {events.map((event) => {
          const Icon =
            event.status === 'Complete'
              ? CheckCircleIcon
              : event.status === 'Active'
                ? RadioButtonCheckedIcon
                : PendingIcon;

          return (
            <Stack key={event.label} direction="row" spacing={2}>
              <Box
                sx={{
                  alignItems: 'center',
                  color:
                    event.status === 'Complete'
                      ? 'success.main'
                      : event.status === 'Active'
                        ? 'primary.main'
                        : 'text.secondary',
                  display: 'flex',
                  pt: 0.2,
                }}
              >
                <Icon fontSize="small" />
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={{ xs: 0.25, sm: 1 }}
                  sx={{ alignItems: { xs: 'flex-start', sm: 'center' } }}
                >
                  <Typography sx={{ fontWeight: 800 }}>{event.label}</Typography>
                  <Typography color="text.secondary" variant="caption">
                    {event.timestamp}
                  </Typography>
                </Stack>
                <Typography color="text.secondary" variant="body2">
                  {event.remarks}
                </Typography>
              </Box>
            </Stack>
          );
        })}
      </Stack>
    </Paper>
  );
}
