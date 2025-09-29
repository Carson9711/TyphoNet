# Hong Kong Typhoon & Emergency Info Aggregator

A comprehensive real-time emergency dashboard for Hong Kong that aggregates typhoon warnings, transport status, road conditions, utilities, and community services into one unified interface.

## Features

### 🌀 Weather & Typhoon Tracking
- Real-time typhoon signal status (T1/T3/T8/T10)
- Wind speed & direction monitoring
- Rainfall intensity by district
- 6-hour & 12-hour forecast tracking

### 🚇 Public Transport Status
- MTR line status with closed stations
- Bus services (KMB, Citybus, NWFB, minibus)
- Ferry route status
- Location-based nearby transport finder
- Bus route search functionality

### 🛣️ Traffic & Roads
- Real-time traffic conditions by district
- Road closures and landslide alerts
- Latest traffic news (within 2 hours)
- Color-coded congestion levels

### ⚡ Infrastructure & Utilities
- Power outage tracking (CLP & HK Electric)
- Mobile network status
- Emergency shelter availability
- Capacity and occupancy monitoring

### 🏪 Community Services
- Open stores (7-Eleven, Circle K, supermarkets)
- School and childcare closures
- Hospital ED status and wait times
- Restaurant service status

### 🚨 Emergency Alerts
- Flood warnings by district and street
- Landslide alerts with severity levels
- Aviation delays and cancellations
- Marine warnings (small craft, gale, storm surge)

### 🤝 Service Requests
- Submit transportation service requests
- Volunteer or paid ride options
- Two-column interface for request management
- Real-time status updates

### 📍 Incident Reporting
- Report incidents by type and district
- Photo upload capability
- Interactive Hong Kong map with incident markers
- District-based incident overview

## Project Structure

```
├── index.html              # Main dashboard interface
├── styles/
│   └── style.css          # Responsive CSS with mobile-first design
├── scripts/
│   └── main.js            # Core JavaScript functionality
├── assets/                # Icons, logos, and images
└── README.md              # This file
```

## Setup & Installation

### Option 1: Static Hosting (Recommended)

1. **Clone or download** this repository
2. **Open** `index.html` in a modern web browser
3. **Enable location services** when prompted for nearby transport features

### Option 2: Local Development Server

1. **Install Node.js** (if not already installed)
2. **Install a simple HTTP server**:
   ```bash
   npm install -g http-server
   ```
3. **Navigate to project directory**:
   ```bash
   cd hk-emergency-dashboard
   ```
4. **Start the server**:
   ```bash
   http-server -p 8080
   ```
5. **Open** `http://localhost:8080` in your browser

### Option 3: GitHub Pages Deployment

1. **Fork** this repository to your GitHub account
2. **Go to** repository Settings → Pages
3. **Select** source branch (usually `main` or `master`)
4. **Access** your dashboard at `https://yourusername.github.io/repository-name`

### Option 4: Netlify Deployment

1. **Visit** [Netlify](https://netlify.com)
2. **Drag and drop** the project folder to Netlify
3. **Get** your live URL instantly

## Configuration

### API Keys Setup

Currently, the dashboard uses mock data for demonstration. To integrate with real APIs:

1. **Create** a `.env` file in the root directory:
   ```env
   HKO_API_KEY=your_hko_api_key
   MTR_API_KEY=your_mtr_api_key
   KMB_API_KEY=your_kmb_api_key
   ```

2. **Update** the API endpoints in `scripts/main.js`:
   ```javascript
   const API_ENDPOINTS = {
       hko: 'https://data.weather.gov.hk/weatherAPI/opendata/',
       mtr: 'https://opendata.mtr.com.hk/',
       kmb: 'https://data.etabus.gov.hk/',
       // Add other endpoints as needed
   };
   ```

### Refresh Interval

Modify the refresh interval in `scripts/main.js`:
```javascript
this.refreshInterval = 5; // minutes (default: 5)
```

## API Data Sources

### Official APIs Used
- **Hong Kong Observatory (HKO)**: Weather and typhoon data
- **MTR Corporation**: Railway service status
- **KMB/Citybus/NWFB**: Bus service information
- **Transport Department**: Traffic conditions
- **Highways Department**: Road closures
- **CLP & HK Electric**: Power outage data
- **Hospital Authority**: Hospital ED status
- **Social Welfare Department**: Emergency shelters

### Data Schema

The dashboard expects data in the following JSON format:

```json
{
  "queryTimestamp": "2024-01-15T10:30:00Z",
  "typhoon": {
    "currentSignal": "T3",
    "signalText": "Strong Wind Signal No. 3",
    "windSpeed": 45,
    "windDirection": "NE",
    "rainfall": 12.5,
    "forecast": {
      "track6h": "Moving NW at 15 km/h",
      "track12h": "Expected to weaken",
      "intensity": "Moderate"
    }
  },
  "transport": {
    "mtr": { "lines": [...] },
    "bus": { "operators": [...] },
    "ferry": { "routes": [...] }
  },
  "roads": {
    "trafficConditions": [...],
    "closures": [...],
    "news": [...]
  },
  "utilities": {
    "power": [...],
    "networks": [...],
    "shelters": [...]
  },
  "services": {
    "stores": [...],
    "schools": [...],
    "hospitals": [...],
    "restaurants": [...]
  },
  "floodAlerts": [...],
  "landslideAlerts": [...],
  "aviationMarine": {...},
  "announcements": [...],
  "config": {
    "refreshIntervalMin": 5,
    "dataSources": {...}
  }
}
```

## Browser Compatibility

- **Chrome** 80+
- **Firefox** 75+
- **Safari** 13+
- **Edge** 80+

## Mobile Support

The dashboard is fully responsive and optimized for:
- **iOS Safari** 13+
- **Android Chrome** 80+
- **Mobile viewport** 320px and up

## Features by Tab

### Weather Tab
- Current typhoon signal with color-coded badge
- Wind speed and direction display
- Rainfall intensity monitoring
- 6-hour and 12-hour forecast tracks

### Transport Tab
- Location-based nearby transport finder
- MTR line status with service disruptions
- Bus route search across all operators
- Ferry service status updates

### Roads Tab
- Traffic congestion with color coding:
  - 🟢 **Green**: Smooth traffic
  - 🟠 **Orange**: Mild congestion
  - 🔴 **Red**: Congested
  - 🟤 **Dark Crimson**: Highly congested
- Real-time road closure alerts
- Latest traffic news updates

### Utilities Tab
- Power outage tracking by area
- Mobile network status monitoring
- Emergency shelter availability

### Services Tab
- Store and supermarket status
- School closure notifications
- Hospital ED wait times
- Restaurant service updates

### Alerts Tab
- Interactive map with flood and landslide markers
- Severity-based color coding
- Aviation and marine warnings
- Government announcements

### Requests Tab
- Two-column layout (LinkedIn-style)
- Service request submission form
- Request management interface
- Real-time status updates

### Incidents Tab
- Incident reporting form with photo upload
- Hong Kong map with incident markers
- District-based incident overview
- 18 Hong Kong districts coverage

## Development

### Adding New Data Sources

1. **Update** the `fetchEmergencyData()` function in `main.js`
2. **Add** new API endpoints to the configuration
3. **Create** corresponding UI update functions
4. **Test** with mock data first

### Customizing the UI

1. **Modify** `styles/style.css` for visual changes
2. **Update** `index.html` for structural changes
3. **Extend** `main.js` for new functionality

### Error Handling

The dashboard includes comprehensive error handling:
- API failure fallbacks
- Loading state management
- User-friendly error messages
- Graceful degradation

## Contributing

1. **Fork** the repository
2. **Create** a feature branch
3. **Make** your changes
4. **Test** thoroughly
5. **Submit** a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues and questions:
- **Create** an issue on GitHub
- **Check** the browser console for error messages
- **Verify** API endpoints are accessible

## Acknowledgments

- Hong Kong Observatory for weather data
- MTR Corporation for transport information
- Various Hong Kong government departments for public data
- OpenStreetMap for mapping services
- Leaflet.js for interactive maps

---

**Last Updated**: January 2024  
**Version**: 1.0.0