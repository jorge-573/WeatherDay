import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'
import { ROUTES } from '../../config/routes'
import { glass } from '../../theme'

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
        px: { xs: 2, md: 4 },
        py: 3,
        ...glass.footer,
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        alignItems={{ xs: 'flex-start', md: 'center' }}
        justifyContent="space-between"
        sx={{ maxWidth: 1080, mx: 'auto', width: '100%', minWidth: 0 }}
      >
        <Box>
          <Typography sx={{ fontWeight: 700 }}>WeatherDay</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            © 2026 WeatherDay Atmospheric Systems
          </Typography>
          <Typography variant="caption" component="p" sx={{ color: 'text.secondary' }}>
            Weather data by{' '}
            <Link href="https://open-meteo.com/" color="inherit">
              Open-Meteo
            </Link>{' '}
            · Alerts by{' '}
            <Link href="https://www.weather.gov/" color="inherit">
              NWS
            </Link>{' '}
            · Location names ©{' '}
            <Link href="https://www.openstreetmap.org/copyright" color="inherit">
              OpenStreetMap
            </Link>{' '}
            contributors
          </Typography>
        </Box>

        <Link
          component={RouterLink}
          to={ROUTES.sources}
          underline="hover"
          sx={{
            fontSize: '0.85rem',
            color: 'text.secondary',
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
            px: 1,
          }}
        >
          Data Sources
        </Link>
      </Stack>
    </Box>
  )
}
