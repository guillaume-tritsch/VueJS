import axios from 'axios'

let cachedToken: string | null = null

async function getAccessToken(): Promise<string> {
  if (cachedToken) return cachedToken

  const clientId = import.meta.env.VITE_OPENSKY_CLIENT_ID
  const clientSecret = import.meta.env.VITE_OPENSKY_CLIENT_SECRET

  const params = new URLSearchParams()
  params.append('grant_type', 'client_credentials')
  params.append('client_id', clientId)
  params.append('client_secret', clientSecret)

  const res = await axios.post(
    '/auth/opensky/auth/realms/opensky-network/protocol/openid-connect/token',
    params,
    { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
  )

  cachedToken = res.data.access_token
  return cachedToken!
}

export async function getFlights() {
  const token = await getAccessToken()

  return axios.get('/api/opensky/states/all', {
    headers: { Authorization: `Bearer ${token}` },
  })
}
