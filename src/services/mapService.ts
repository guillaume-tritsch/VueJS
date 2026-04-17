import L from 'leaflet'

const PLANE_PATH =
  'M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z'

export function createPlaneIcon(altitude: number, heading: number): L.DivIcon {
  let color = '#4fc3f7'
  if (altitude < 3000) color = '#f87171'
  else if (altitude < 8000) color = '#fbbf24'

  return L.divIcon({
    html: `
      <div style="transform:rotate(${heading}deg);color:${color};width:100%;height:100%;
           display:flex;align-items:center;justify-content:center;
           filter:drop-shadow(0 1px 2px rgba(0,0,0,.5));transition:transform .5s linear">
        <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
          <path d="${PLANE_PATH}"/>
        </svg>
      </div>`,
    className: 'plane-icon',
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -13],
  })
}

export function makePopup(
  icao24: string,
  callsign: string,
  country: string,
  altitude: number,
  speed: number,
  heading: number,
): string {
  return `
    <div class="popup-content" style="padding:10px;font-size:13px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <strong style="font-size:15px">${callsign}</strong>
        <div style="display:flex;gap:4px">
          <button onclick="window.dispatchEvent(new CustomEvent('toggleFavorite',{detail:{icao24:'${icao24}', callsign:'${callsign}'}}))"
                  style="background:none;color:#fbbf24;border:none;cursor:pointer;font-size:15px;padding:0"
                  title="Add to favorites">★</button>
          <button onclick="window.dispatchEvent(new CustomEvent('locatePlane',{detail:'${icao24}'}))"
                  style="background:#16213e;color:#4fc3f7;border:1px solid #333;
                         border-radius:3px;padding:2px 6px;cursor:pointer;font-size:11px">Zoom</button>
        </div>
      </div>
      <p style="margin:0 0 6px;color:#ccc">Country: ${country}</p>
      <p style="margin:2px 0;color:#aaa">Altitude: ${Math.round(altitude)} m</p>
      <p style="margin:2px 0;color:#aaa">Speed: ${speed} km/h</p>
      <p style="margin:2px 0 8px;color:#aaa">Heading: ${Math.round(heading)}°</p>
      <button onclick="window.dispatchEvent(new CustomEvent('openDetails',{detail:'${icao24}'}))"
              style="width:100%;background:#4fc3f7;color:#111;border:none;border-radius:3px;
                     padding:5px;cursor:pointer;font-weight:bold;font-size:12px">More info</button>
    </div>`
}
