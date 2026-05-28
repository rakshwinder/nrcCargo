import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import AssignmentIcon from '@mui/icons-material/Assignment';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import HistoryIcon from '@mui/icons-material/History';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import PaymentsIcon from '@mui/icons-material/Payments';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import RouteIcon from '@mui/icons-material/Route';
import TrainIcon from '@mui/icons-material/Train';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { useMemo, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types/domain';

const drawerWidth = 286;

interface NavItem {
  label: string;
  path: string;
  icon: typeof DashboardIcon;
  roles: Role[];
}

const allRoles: Role[] = [
  'facilitator-priority',
  'facilitator-standard',
  'district-supervisor',
  'hq-director',
  'port-operations',
  'finance-admin',
];

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: DashboardIcon, roles: allRoles },
  {
    label: 'Registration',
    path: '/registration',
    icon: AssignmentIcon,
    roles: ['facilitator-priority', 'facilitator-standard', 'district-supervisor', 'hq-director'],
  },
  {
    label: 'Booking Wizard',
    path: '/bookings/new',
    icon: TrainIcon,
    roles: ['facilitator-priority', 'facilitator-standard'],
  },
  {
    label: 'Approvals',
    path: '/approvals',
    icon: FactCheckIcon,
    roles: ['district-supervisor', 'hq-director'],
  },
  {
    label: 'Payments',
    path: '/payments',
    icon: PaymentsIcon,
    roles: ['facilitator-priority', 'facilitator-standard', 'hq-director', 'finance-admin'],
  },
  {
    label: 'Port Operations',
    path: '/port-operations',
    icon: TrainIcon,
    roles: ['port-operations', 'hq-director'],
  },
  {
    label: 'AWB',
    path: '/awb',
    icon: QrCode2Icon,
    roles: ['facilitator-priority', 'facilitator-standard', 'port-operations', 'hq-director'],
  },
  {
    label: 'Admin Panel',
    path: '/admin',
    icon: AdminPanelSettingsIcon,
    roles: ['finance-admin', 'hq-director'],
  },
  {
    label: 'Masters',
    path: '/masters',
    icon: RouteIcon,
    roles: ['finance-admin', 'hq-director'],
  },
  {
    label: 'Audit Logs',
    path: '/audit',
    icon: HistoryIcon,
    roles: ['finance-admin', 'hq-director'],
  },
];

export function AppShell() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleNav = useMemo(
    () => navItems.filter((item) => user && item.roles.includes(user.role)),
    [user],
  );

  const initials = user?.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

  const drawer = (
    <Stack sx={{ height: '100%' }}>
      <Box sx={{ px: 3, py: 2.5 }}>
        <Typography color="primary.main" variant="h6">
          NRC e-Cargo
        </Typography>
        <Typography color="text.secondary" variant="body2">
          Operations Platform
        </Typography>
      </Box>
      <Divider />
      <List sx={{ flex: 1, px: 1.5, py: 2 }}>
        {visibleNav.map((item) => {
          const Icon = item.icon;
          const selected = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
              selected={selected}
              sx={{ borderRadius: 2, mb: 0.5 }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Icon color={selected ? 'primary' : 'inherit'} />
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{ primary: { sx: { fontWeight: selected ? 800 : 600 } } }}
              />
            </ListItemButton>
          );
        })}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>{initials}</Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography noWrap variant="subtitle2">
              {user?.name}
            </Typography>
            <Typography color="text.secondary" noWrap variant="caption">
              {user?.roleLabel}
            </Typography>
          </Box>
        </Stack>
        <Button
          color="secondary"
          fullWidth
          onClick={() => {
            logout();
            navigate('/');
          }}
          startIcon={<LogoutIcon />}
          sx={{ mt: 2 }}
          variant="outlined"
        >
          Sign out
        </Button>
      </Box>
    </Stack>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        color="inherit"
        elevation={0}
        position="fixed"
        sx={{
          borderBottom: '1px solid',
          borderColor: 'divider',
          ml: { md: `${drawerWidth}px` },
          width: { md: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar>
          <IconButton
            aria-label="Open navigation"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ display: { md: 'none' }, mr: 1 }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography noWrap variant="h6">
              {user?.company}
            </Typography>
            <Typography color="text.secondary" noWrap variant="body2">
              {user?.roleLabel}
            </Typography>
          </Box>
          <Avatar sx={{ bgcolor: 'secondary.main', display: { xs: 'none', sm: 'flex' } }}>
            {initials}
          </Avatar>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ flexShrink: { md: 0 }, width: { md: drawerWidth } }}
      >
        <Drawer
          ModalProps={{ keepMounted: true }}
          onClose={() => setMobileOpen(false)}
          open={mobileOpen}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          variant="temporary"
        >
          {drawer}
        </Drawer>
        <Drawer
          open
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          variant="permanent"
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          bgcolor: 'background.default',
          flexGrow: 1,
          minHeight: '100vh',
          px: { xs: 2, md: 4 },
          py: { xs: 10, md: 11 },
          width: { md: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
