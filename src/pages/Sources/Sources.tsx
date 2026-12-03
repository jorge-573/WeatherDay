import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { SectionLabel } from '../../components/shared'

function ProviderLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" color="inherit" underline="hover">
      {children}
    </Link>
  )
}

export function Sources() {
  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <Box>
        <SectionLabel>Credits</SectionLabel>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          Data Sources
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 720 }}>
          WeatherDay uses free public data. Each provider below is what a part of the app comes from, and the terms that
          apply to it.
        </Typography>
      </Box>

      <Stack component="ul" spacing={2.5} sx={{ listStyle: 'none', p: 0, m: 0, maxWidth: 720 }}>
        <Source
          name="Open-Meteo"
          href="https://open-meteo.com/"
          detail={
            <>
              Forecast, city search, and air quality.{' '}
              <ProviderLink href="https://open-meteo.com/en/license">CC BY 4.0</ProviderLink>, free for non-commercial
              use.
            </>
          }
        />
        <Source
          name="National Weather Service"
          href="https://www.weather.gov/documentation/services-web-api"
          detail="Alerts. US government public domain."
        />
        <Source name="NOAA MRMS" href="https://www.weather.gov/" detail="US radar. US government public domain." />
        <Source
          name="RainViewer"
          href="https://www.rainviewer.com/api.html"
          detail="Worldwide radar. Free API, attribution required."
        />
        <Source
          name="Storm Prediction Center"
          href="https://www.spc.noaa.gov/"
          detail="Convective outlooks. US government public domain."
        />
        <Source
          name={
            <>
              <ProviderLink href="https://nominatim.org/">Nominatim</ProviderLink>
              {' / '}
              <ProviderLink href="https://www.openstreetmap.org/copyright">OpenStreetMap</ProviderLink>
            </>
          }
          detail="Location names. ODbL, attribution required."
        />
        <Source
          name="Esri"
          href="https://www.esri.com/"
          detail="Basemap tiles. Esri terms, attribution required. The map already shows this credit."
        />
        <Source
          name="Material Symbols"
          href="https://fonts.google.com/icons"
          detail="Weather icons. Apache License 2.0."
        />
      </Stack>
    </Stack>
  )
}

function Source({ name, href, detail }: { name: ReactNode; href?: string; detail: ReactNode }) {
  return (
    <Box component="li">
      <Typography sx={{ fontWeight: 700 }}>{href ? <ProviderLink href={href}>{name}</ProviderLink> : name}</Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {detail}
      </Typography>
    </Box>
  )
}
