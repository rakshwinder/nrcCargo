import Chip from '@mui/material/Chip';
import type { ChipProps } from '@mui/material/Chip';

interface StatusChipProps {
  label: string;
  size?: ChipProps['size'];
}

const colorMap: Record<string, ChipProps['color']> = {
  Activated: 'success',
  Approved: 'success',
  Complete: 'success',
  Completed: 'success',
  Confirmed: 'success',
  Forwarded: 'info',
  'District Review': 'info',
  'HQ Approval': 'info',
  'Cargo Review': 'info',
  Active: 'info',
  Submitted: 'primary',
  Payment: 'warning',
  Pending: 'warning',
  Waitlisted: 'warning',
  'Port Validation': 'secondary',
  'AWB Generated': 'success',
  'Sent Back': 'warning',
  Rejected: 'error',
};

export function StatusChip({ label, size = 'small' }: StatusChipProps) {
  return (
    <Chip
      color={colorMap[label] ?? 'default'}
      label={label}
      size={size}
      sx={{ minWidth: 90 }}
      variant={colorMap[label] ? 'filled' : 'outlined'}
    />
  );
}
