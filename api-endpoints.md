# API Endpoints Reference

This document lists the official API endpoints for integrating real-time data into the Hong Kong Emergency Dashboard.

## Weather & Typhoon Data

### Hong Kong Observatory (HKO)
- **Base URL**: `https://data.weather.gov.hk/weatherAPI/opendata/`
- **Current Weather**: `weather.php?dataType=rhrread&lang=en`
- **Typhoon Info**: `weather.php?dataType=warnsum&lang=en`
- **Forecast**: `weather.php?dataType=fnd&lang=en`
- **Rainfall**: `weather.php?dataType=rhrread&lang=en`

## Transport Services

### MTR Corporation
- **Base URL**: `https://opendata.mtr.com.hk/`
- **Line Status**: `data/mtr_lines_and_stations.csv`
- **Service Updates**: `data/mtr_service_update.json`

### Bus Services
- **KMB**: `https://data.etabus.gov.hk/v1/transport/kmb/`
- **Citybus**: `https://rt.data.gov.hk/v1/transport/citybus-nwfb/`
- **NWFB**: `https://rt.data.gov.hk/v1/transport/citybus-nwfb/`

### Ferry Services
- **Transport Department**: `https://data.gov.hk/en-data/dataset/hk-td-tis_2-ferry-services`

## Traffic & Roads

### Transport Department
- **Traffic Speed Map**: `https://api.data.gov.hk/v1/historical-archive/get-file`
- **Traffic Incidents**: `https://resource.data.one.gov.hk/td/`

### Highways Department
- **Road Works**: `https://data.gov.hk/en-data/dataset/hk-hyd-sm_4-major-road-works-information`

## Utilities & Infrastructure

### Power Companies
- **CLP Power**: `https://www.clp.com.hk/en/customer-service/power-outage`
- **HK Electric**: `https://www.hkelectric.com/en/customer-service/power-supply-information`

### Mobile Networks
- **CSL**: Status page monitoring
- **3HK**: Status page monitoring
- **SmarTone**: Status page monitoring

## Emergency Services

### Social Welfare Department
- **Emergency Shelters**: `https://data.gov.hk/en-data/dataset/hk-swd-opendata-list-of-emergency-shelters`

### Hospital Authority
- **AED Wait Times**: `https://data.gov.hk/en-data/dataset/ha-ha_aewtdata-aed-waiting-time`

## Geographic Data

### Lands Department
- **Flood Alerts**: `https://www.geoinfo.gov.hk/`
- **Landslide Warnings**: `https://hkss.cedd.gov.hk/hkss/en/`

## Government Announcements

### GovHK
- **Press Releases**: `https://www.info.gov.hk/gia/general/rss/`
- **Emergency Broadcasts**: `https://www.gov.hk/en/theme/emergency/`

## Aviation & Marine

### Airport Authority
- **Flight Information**: `https://data.gov.hk/en-data/dataset/aahk-team1-flight-information`

### Marine Department
- **Marine Warnings**: Integrated with HKO marine forecasts

## Implementation Notes

### Authentication
Most Hong Kong government APIs are open and don't require authentication. However, some services may require:
- API keys for higher rate limits
- Registration for commercial use

### Rate Limits
- HKO APIs: Generally 1000 requests/day
- Transport APIs: Varies by service
- Government Open Data: Usually unlimited for public use

### Data Formats
- Most APIs return JSON format
- Some legacy services use XML or CSV
- Real-time data typically updates every 1-5 minutes

### CORS Considerations
For browser-based applications, you may need to:
- Use a proxy server for some APIs
- Implement server-side data aggregation
- Use JSONP where supported

### Error Handling
Always implement fallbacks for:
- API downtime
- Network connectivity issues
- Rate limit exceeded
- Invalid responses

### Example Implementation

```javascript
// Example API call structure
async function fetchHKOWeather() {
    try {
        const response = await fetch('https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=rhrread&lang=en');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('HKO API error:', error);
        return null;
    }
}
```

### Data Refresh Strategy
- **Critical data** (typhoon signals): Every 1-2 minutes
- **Transport status**: Every 2-5 minutes
- **Traffic conditions**: Every 5-10 minutes
- **Utility status**: Every 10-15 minutes
- **Service information**: Every 15-30 minutes

### Backup Data Sources
When primary APIs fail, consider:
- Cached data from previous successful calls
- Alternative data sources
- Manual data entry interfaces
- Social media monitoring for updates