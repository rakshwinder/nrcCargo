import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { SvgIconComponent } from '@mui/icons-material';

interface MetricCardProps {
  label: string;
  value: string;
  helper: string;
  icon: SvgIconComponent;
}

export function MetricCard({ label, value, helper, icon: Icon }: MetricCardProps) {
  return (
    <Card>
      <CardContent>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Stack
            sx={{
              alignItems: 'center',
              width: 44,
              height: 44,
              borderRadius: 2,
              bgcolor: 'primary.light',
              color: 'primary.dark',
              flexShrink: 0,
              justifyContent: 'center',
            }}
          >
            <Icon fontSize="small" />
          </Stack>
          <Stack spacing={0.5} sx={{ minWidth: 0 }}>
            <Typography color="text.secondary" noWrap variant="body2">
              {label}
            </Typography>
            <Typography component="p" variant="h5">
              {value}
            </Typography>
            <Typography color="text.secondary" noWrap variant="caption">
              {helper}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
