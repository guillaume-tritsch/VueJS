export interface FlightState {
  icao24: string
  callsign: string
  country: string
  lng: number
  lat: number
  altitude: number
  speed: number
  heading: number
}

export interface CountryEntry {
  name: string
  count: number
}

export interface AircraftData {
  ICAO: string
  Registration: string
  Manufacturer: string
  Type: string
  RegisteredOwners: string
  error?: string
}
