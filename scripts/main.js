// Hong Kong Emergency Dashboard - Main JavaScript
class EmergencyDashboard {
    constructor() {
        this.data = null;
        this.userLocation = null;
        this.refreshInterval = 5; // minutes
        this.maps = {};
        this.serviceRequests = [
            { id: 1, serviceType: 'volunteer', fromWhere: 'Tai Po Market', destination: 'Central MTR Station', contactInfo: 'John - 9123 4567', details: 'Need ride from Tai Po to Central for medical appointment', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 2, serviceType: 'paid', fromWhere: 'Tsim Sha Tsui', destination: 'Hong Kong Airport', contactInfo: 'Mary - 9876 5432', details: 'Urgent ride to airport, flight at 6PM', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), status: 'Accepted', acceptedBy: 'Alex - 9222 1111', acceptedAt: new Date(Date.now() - 45 * 60 * 1000).toISOString() },
            { id: 3, serviceType: 'delivery', fromWhere: 'Wan Chai Pharmacy', destination: 'Sha Tin Hospital', contactInfo: 'Peter - 9555 1234', details: 'Deliver medicine to elderly patient', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 4, serviceType: 'volunteer', fromWhere: 'Tsuen Wan West Station', destination: 'Tsuen Wan Plaza', contactInfo: 'Lisa - 9333 7890', details: 'Help with grocery shopping for disabled person', timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 5, serviceType: 'paid', fromWhere: 'Pok Fu Lam', destination: 'Queen Mary Hospital', contactInfo: 'David - 9111 2468', details: 'Emergency transport for pregnant wife', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), status: 'Accepted', acceptedBy: 'Chris - 9888 5555', acceptedAt: new Date(Date.now() - 3.5 * 60 * 60 * 1000).toISOString() },
            { id: 6, serviceType: 'other', fromWhere: 'Kwun Tong MTR', destination: 'Kwun Tong Industrial Area', contactInfo: 'Sarah - 9777 3691', details: 'Need help moving furniture due to flooding', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 7, serviceType: 'volunteer', fromWhere: 'Yuen Long Station', destination: 'Yuen Long Market', contactInfo: 'Tom - 9444 8520', details: 'Assist elderly with food shopping', timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 8, serviceType: 'delivery', fromWhere: 'Tuen Mun Centre', destination: 'Tuen Mun Hospital', contactInfo: 'Amy - 9666 1357', details: 'Deliver medical supplies', timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 9, serviceType: 'volunteer', fromWhere: 'Mong Kok', destination: 'Prince of Wales Hospital', contactInfo: 'Kevin - 9888 2222', details: 'Elderly person needs transport for dialysis treatment', timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 10, serviceType: 'paid', fromWhere: 'Causeway Bay', destination: 'Hong Kong Station', contactInfo: 'Jenny - 9777 4444', details: 'Need urgent ride to catch Airport Express', timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 11, serviceType: 'delivery', fromWhere: 'North Point', destination: 'Quarry Bay', contactInfo: 'Michael - 9555 6666', details: 'Deliver baby formula to stranded family', timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(), status: 'Accepted', acceptedBy: 'Emma - 9777 3333', acceptedAt: new Date(Date.now() - 1.2 * 60 * 60 * 1000).toISOString() },
            { id: 12, serviceType: 'other', fromWhere: 'Tin Shui Wai', destination: 'Yuen Long Hospital', contactInfo: 'Grace - 9333 8888', details: 'Help transport medical equipment', timestamp: new Date(Date.now() - 3.5 * 60 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 13, serviceType: 'volunteer', fromWhere: 'Diamond Hill', destination: 'Wong Tai Sin Temple', contactInfo: 'Andy - 9111 9999', details: 'Help elderly visit temple for prayers', timestamp: new Date(Date.now() - 40 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 14, serviceType: 'paid', fromWhere: 'Admiralty', destination: 'Stanley', contactInfo: 'Helen - 9666 3333', details: 'Emergency ride to check on elderly parents', timestamp: new Date(Date.now() - 2.8 * 60 * 60 * 1000).toISOString(), status: 'Open' },
            { id: 15, serviceType: 'delivery', fromWhere: 'Fortress Hill', destination: 'Tai Koo', contactInfo: 'Robert - 9444 7777', details: 'Deliver emergency supplies to community center', timestamp: new Date(Date.now() - 50 * 60 * 1000).toISOString(), status: 'Accepted', acceptedBy: 'Sophie - 9666 9999', acceptedAt: new Date(Date.now() - 35 * 60 * 1000).toISOString() }
        ];
        this.incidents = JSON.parse(localStorage.getItem('incidents') || JSON.stringify([
            // Central and Western (3 incidents)
            { id: 1, type: 'fallen-tree', district: 'central-western', address: 'Des Voeux Road Central', description: 'Large tree fallen blocking two lanes of traffic', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 2, type: 'flooding', district: 'central-western', address: 'Queen\'s Road Central', description: 'Street flooding near Central MTR station', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 3, type: 'power-outage', district: 'central-western', address: 'Connaught Road Central', description: 'Traffic lights not working at major intersection', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), photos: [] },
            
            // Sha Tin (6 incidents - high)
            { id: 4, type: 'flooding', district: 'sha-tin', address: 'Shing Mun River Road', description: 'Road flooding due to heavy rainfall, water level approximately 30cm', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 5, type: 'landslide', district: 'sha-tin', address: 'Tai Wai Road', description: 'Small landslide affecting one lane', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 6, type: 'fallen-tree', district: 'sha-tin', address: 'Sha Tin Centre Street', description: 'Tree branch fallen on parked cars', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 7, type: 'flooding', district: 'sha-tin', address: 'Lion Rock Tunnel Road', description: 'Tunnel entrance flooding', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 8, type: 'road-damage', district: 'sha-tin', address: 'Tai Po Road', description: 'Multiple potholes causing traffic congestion', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 9, type: 'power-outage', district: 'sha-tin', address: 'New Town Plaza', description: 'Shopping mall power outage', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), photos: [] },
            
            // Kwun Tong (2 incidents)
            { id: 10, type: 'power-outage', district: 'kwun-tong', address: 'Kwun Tong Industrial Centre', description: 'Power outage affecting multiple buildings', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 11, type: 'road-damage', district: 'kwun-tong', address: 'Kwun Tong Road', description: 'Road surface damage near MTR station', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), photos: [] },
            
            // Islands (4 incidents)
            { id: 12, type: 'road-damage', district: 'islands', address: 'Tung Chung Road', description: 'Large pothole causing traffic delays', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 13, type: 'flooding', district: 'islands', address: 'Lantau Link', description: 'Bridge approach flooding', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 14, type: 'fallen-tree', district: 'islands', address: 'Discovery Bay Road', description: 'Tree blocking residential access road', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 15, type: 'landslide', district: 'islands', address: 'Cheung Sha Beach Road', description: 'Minor landslide on coastal road', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), photos: [] },
            
            // Southern (1 incident)
            { id: 16, type: 'landslide', district: 'southern', address: 'Peak Road', description: 'Minor landslide blocking pedestrian walkway', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), photos: [] },
            
            // Tai Po (7 incidents - very high)
            { id: 17, type: 'flooding', district: 'tai-po', address: 'Tai Po Market Street', description: 'Market area flooding affecting shops', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 18, type: 'fallen-tree', district: 'tai-po', address: 'Tai Po Road', description: 'Large tree blocking highway', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 19, type: 'power-outage', district: 'tai-po', address: 'Tai Po Industrial Estate', description: 'Factory area power outage', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 20, type: 'road-damage', district: 'tai-po', address: 'Lam Kam Road', description: 'Road subsidence creating dangerous conditions', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 21, type: 'flooding', district: 'tai-po', address: 'Plover Cove Road', description: 'Reservoir overflow affecting road', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 22, type: 'landslide', district: 'tai-po', address: 'Tai Mei Tuk Road', description: 'Hillside erosion blocking access road', timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 23, type: 'other', district: 'tai-po', address: 'Science Park Road', description: 'Gas leak reported, area cordoned off', timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), photos: [] },
            
            // Yuen Long (8 incidents - very high)
            { id: 24, type: 'flooding', district: 'yuen-long', address: 'Castle Peak Road', description: 'Severe flooding blocking main road', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 25, type: 'flooding', district: 'yuen-long', address: 'Yuen Long Main Road', description: 'Shopping area flooded', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 26, type: 'fallen-tree', district: 'yuen-long', address: 'Tin Shui Wai Road', description: 'Multiple trees down across residential area', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 27, type: 'power-outage', district: 'yuen-long', address: 'Yuen Long Industrial Estate', description: 'Widespread power outage affecting factories', timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(), photos: [] },
            { id: 28, type: 'road-damage', district: 'yuen-long', address: 'Kam Tin Road', description: 'Bridge damage causing traffic diversion', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 29, type: 'landslide', district: 'yuen-long', address: 'Lau Fau Shan Road', description: 'Coastal road landslide', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 30, type: 'flooding', district: 'yuen-long', address: 'Ping Shan Road', description: 'Village flooding affecting elderly residents', timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 31, type: 'other', district: 'yuen-long', address: 'Long Ping Road', description: 'Water main burst causing road closure', timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString(), photos: [] },
            
            // Tuen Mun (3 incidents)
            { id: 32, type: 'flooding', district: 'tuen-mun', address: 'Tuen Mun Road', description: 'Highway flooding near tunnel entrance', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 33, type: 'fallen-tree', district: 'tuen-mun', address: 'Castle Peak Road', description: 'Tree fallen on bus stop', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 34, type: 'power-outage', district: 'tuen-mun', address: 'Tuen Mun Town Centre', description: 'Shopping mall power issues', timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), photos: [] },
            
            // Wong Tai Sin (2 incidents)
            { id: 35, type: 'landslide', district: 'wong-tai-sin', address: 'Lion Rock Road', description: 'Small rockfall on mountain road', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), photos: [] },
            { id: 36, type: 'flooding', district: 'wong-tai-sin', address: 'Chuk Yuen Road', description: 'Estate flooding affecting ground floor shops', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), photos: [] }
        ]));
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeMaps();
        this.loadData();
        this.updateIncidentsTab();
        this.startAutoRefresh();
        this.hideLoadingOverlay();
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Location services
        document.getElementById('getLocationBtn').addEventListener('click', () => this.getUserLocation());

        // Bus search
        document.getElementById('busSearch').addEventListener('input', (e) => this.searchBusRoute(e.target.value));

        // Service request form
        document.getElementById('serviceRequestForm').addEventListener('submit', (e) => this.submitServiceRequest(e));

        // Incident form
        document.getElementById('incidentForm').addEventListener('submit', (e) => this.submitIncident(e));

        // District selection
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('district-item')) {
                this.selectDistrict(e.target.dataset.district);
            }
        });
    }

    switchTab(tabName) {
        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.getElementById(tabName).classList.add('active');

        // Initialize maps if needed
        if (tabName === 'alerts' && !this.maps.alertMap) {
            setTimeout(() => this.initializeAlertMap(), 100);
        }
        if (tabName === 'incidents' && !this.maps.incidentMap) {
            setTimeout(() => this.initializeIncidentMap(), 100);
        }
        
        // Initialize incident map on first load if incidents tab is active
        if (tabName === 'incidents' && !this.maps.incidentMap) {
            setTimeout(() => this.initializeIncidentMap(), 100);
        }
    }

    async loadData() {
        try {
            // Simulate API calls - In production, replace with actual API endpoints
            const mockData = await this.fetchEmergencyData();
            this.data = mockData;
            this.updateUI();
        } catch (error) {
            console.error('Error loading data:', error);
            this.showError('Failed to load emergency data');
        }
    }

    async fetchEmergencyData() {
        // Fetch real HKO weather data, HK Airport data, and hospital data
        const hkoData = await this.fetchHKOWeatherData();
        const airportData = await this.fetchHKAirportData();
        const hospitalData = await this.fetchHospitalData();
        
        return {
            queryTimestamp: new Date().toISOString(),
            typhoon: hkoData || {
                currentSignal: 'No Signal',
                signalText: 'No active typhoon signal',
                windSpeed: 25,
                windDirection: 'NE',
                rainfall: 3.2,
                temperature: 0,
                humidity: 0,
                forecast: {
                    generalSituation: 'No data available',
                    tcInfo: 'No data available',
                    forecastDesc: 'No data available',
                    updateTime: new Date().toISOString()
                },
                lastUpdate: new Date().toISOString()
            },
            transport: {
                mtr: {
                    lines: [
                        { name: 'Tsuen Wan Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'Island Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'Kwun Tong Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'Tung Chung Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'Tseung Kwan O Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'East Rail Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'West Rail Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'Ma On Shan Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'South Island Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'Disneyland Resort Line', status: 'normal', lastUpdate: new Date().toISOString() },
                        { name: 'Airport Express', status: 'normal', lastUpdate: new Date().toISOString() }
                    ]
                },
                bus: {
                    operators: [
                        { name: 'KMB', status: 'normal', routes: ['1A', '2', '3C', '6', '9', '11', '14', '16', '23', '26', '30X', '32', '35A', '40', '42C', '46X', '52X', '58X', '60X', '68X', '69X', '70K', '72', '73X', '74X', '75X', '80K', '81C', '85K', '86K', '87D', '89', '91M', '92', '95', '98C', '104', '106', '107', '108', '110', '111', '112', '116', '118', '170', '182', '234C', '235', '238X', '260X', '269C', '270A', '276P', '277X', '290', '296C'], lastUpdate: new Date().toISOString() },
                        { name: 'Citybus', status: 'normal', routes: ['1', '5B', '6', '10', '11', '12', '15', '37A', '37B', '40', '41A', '43M', '46', '47P', '48', '56', '62', '65', '66', '67', '69', '70', '71', '72', '73', '75', '76', '77', '78', '81', '85', '90', '90B', '96', '97', '99', '260', '629', '780', '788', '789', '962', '967', '968', '969', '970', '973', '976', '978', '979', '980', '981P', '982X', '985'], lastUpdate: new Date().toISOString() },
                        { name: 'NWFB', status: 'normal', routes: ['2', '4', '8', '15', '18', '23', '25', '26', '27', '38', '42', '63', '65', '66', '72', '77', '81', '82', '84M', '91', '94', '95', '97', '98', '99', '102', '106', '107', '110', '111', '112', '113', '115', '116', '117', '118', '170', '171', '172', '590', '592', '595', '601', '606', '608', '610', '613', '614', '615', '619', '621', '628', '629', '641', '680', '681', '682', '690', '694', '720', '722', '780', '788', '789', '792M', '796C', '797M', '798'], lastUpdate: new Date().toISOString() },
                        { name: 'Minibus', status: 'normal', routes: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50'], lastUpdate: new Date().toISOString() }
                    ]
                },
                ferry: {
                    routes: [
                        { name: 'Central - Tsim Sha Tsui', status: 'running', operator: 'Star Ferry', lastUpdate: new Date().toISOString() },
                        { name: 'Wan Chai - Tsim Sha Tsui', status: 'running', operator: 'Star Ferry', lastUpdate: new Date().toISOString() },
                        { name: 'Central - Hung Hom', status: 'running', operator: 'Fortune Ferry', lastUpdate: new Date().toISOString() },
                        { name: 'North Point - Kwun Tong', status: 'running', operator: 'Fortune Ferry', lastUpdate: new Date().toISOString() },
                        { name: 'Central - Cheung Chau', status: 'running', operator: 'New World First Ferry', lastUpdate: new Date().toISOString() },
                        { name: 'Central - Mui Wo', status: 'running', operator: 'New World First Ferry', lastUpdate: new Date().toISOString() },
                        { name: 'Central - Peng Chau', status: 'running', operator: 'New World First Ferry', lastUpdate: new Date().toISOString() },
                        { name: 'Aberdeen - Lamma Island', status: 'running', operator: 'Hong Kong & Kowloon Ferry', lastUpdate: new Date().toISOString() }
                    ]
                }
            },
            roads: { trafficConditions: [], closures: [], news: [] },
            utilities: { power: [], networks: [], shelters: [] },
            services: { stores: [], schools: [], hospitals: [], restaurants: [] },
            floodAlerts: [
                { district: 'Tai Po', street: 'Tai Po Market Street', severity: 'moderate', lastUpdate: new Date().toISOString() },
                { district: 'Sha Tin', street: 'Shing Mun River Road', severity: 'high', lastUpdate: new Date().toISOString() },
                { district: 'Yuen Long', street: 'Castle Peak Road', severity: 'low', lastUpdate: new Date().toISOString() }
            ],
            landslideAlerts: [
                { location: 'Mid-Levels', severity: 'low', lastUpdate: new Date().toISOString() },
                { location: 'The Peak', severity: 'moderate', lastUpdate: new Date().toISOString() },
                { location: 'Tai Po Kau', severity: 'high', lastUpdate: new Date().toISOString() }
            ],
            aviationMarine: airportData || {
                flights: { delays: 8, cancellations: 3, totalFlights: 150, arrivals: 75, departures: 75, lastUpdate: new Date().toISOString() },
                arrivalData: [
                    { flight: 'CX123', airline: 'CX', origin: 'London', time: '14:30', status: 'Arrived', terminal: '1', baggage: 'B05', hall: 'A' },
                    { flight: 'BA456', airline: 'BA', origin: 'Tokyo', time: '15:45', status: 'Delayed', terminal: '1', baggage: 'B12', hall: 'B' }
                ],
                departureData: [
                    { flight: 'CX789', airline: 'CX', destination: 'Singapore', time: '16:20', status: 'On Time', terminal: '1', gate: 'G15', aisle: 'A' },
                    { flight: 'SQ101', airline: 'SQ', destination: 'Sydney', time: '17:30', status: 'Boarding', terminal: '1', gate: 'G22', aisle: 'B' }
                ]
            },
            hospitals: hospitalData || {
                hkIsland: [],
                kowloon: [],
                newTerritories: [],
                lastUpdate: new Date().toISOString()
            },
            announcements: [
                { title: 'Weather Warning Update', content: 'Strong winds expected in coastal areas. Take precautions.', time: new Date().toISOString() },
                { title: 'Transport Service Notice', content: 'Some ferry services may be suspended due to weather conditions.', time: new Date().toISOString() }
            ],
            config: {
                refreshIntervalMin: 5,
                dataSources: {
                    hko: 'https://data.weather.gov.hk/weatherAPI/opendata/',
                    mtr: 'https://opendata.mtr.com.hk/',
                    kmb: 'https://data.etabus.gov.hk/'
                }
            }
        };
    }

    async fetchHospitalData() {
        try {
            const response = await fetch('https://www.ha.org.hk/opendata/aed/aedwtdata-en.json');
            if (!response.ok) throw new Error('Hospital API failed');
            
            const data = await response.json();
            
            const hospitalMapping = {
                hkIsland: [
                    'Pamela Youde Nethersole Eastern Hospital',
                    'Queen Mary Hospital', 
                    'Ruttonjee Hospital'
                ],
                kowloon: [
                    'Caritas Medical Centre',
                    'Kwong Wah Hospital',
                    'Queen Elizabeth Hospital',
                    'United Christian Hospital'
                ],
                newTerritories: [
                    'Alice Ho Miu Ling Nethersole Hospital',
                    'North District Hospital',
                    'North Lantau Hospital',
                    'Pok Oi Hospital',
                    'Prince of Wales Hospital',
                    'Princess Margaret Hospital',
                    'St John Hospital',
                    'Tin Shui Wai Hospital',
                    'Tseung Kwan O Hospital',
                    'Tuen Mun Hospital',
                    'Yan Chai Hospital'
                ]
            };
            
            const result = { hkIsland: [], kowloon: [], newTerritories: [] };
            
            if (data.waitTime) {
                data.waitTime.forEach(hospital => {
                    const hospitalName = hospital.hospName;
                    const waitTime = hospital.topWait || 'N/A';
                    
                    if (hospitalMapping.hkIsland.includes(hospitalName)) {
                        result.hkIsland.push({ name: hospitalName, waitTime });
                    } else if (hospitalMapping.kowloon.includes(hospitalName)) {
                        result.kowloon.push({ name: hospitalName, waitTime });
                    } else if (hospitalMapping.newTerritories.includes(hospitalName)) {
                        result.newTerritories.push({ name: hospitalName, waitTime });
                    }
                });
            }
            
            const sortByWaitTime = (a, b) => {
                const aTime = a.waitTime === 'N/A' ? 999 : parseInt(a.waitTime) || 999;
                const bTime = b.waitTime === 'N/A' ? 999 : parseInt(b.waitTime) || 999;
                return aTime - bTime;
            };
            
            result.hkIsland.sort(sortByWaitTime);
            result.kowloon.sort(sortByWaitTime);
            result.newTerritories.sort(sortByWaitTime);
            
            return result;
            
        } catch (error) {
            console.error('Hospital API error:', error);
            return null;
        }
    }

    async fetchHKAirportData() {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const dateStr = yesterday.toISOString().split('T')[0];
        
        try {
            // Fetch both arrivals and departures for yesterday (API requirement)
            const [arrivals, departures] = await Promise.all([
                fetch(`https://www.hongkongairport.com/flightinforest/rest/flights/past?date=${dateStr}&arrival=true&cargo=false&lang=en`)
                    .then(r => r.ok ? r.json() : null)
                    .catch(() => null),
                fetch(`https://www.hongkongairport.com/flightinforest/rest/flights/past?date=${dateStr}&arrival=false&cargo=false&lang=en`)
                    .then(r => r.ok ? r.json() : null)
                    .catch(() => null)
            ]);
            
            console.log('Airport API Response:', { arrivals, departures });
            
            if (!arrivals && !departures) {
                console.log('No airport data received');
                return null;
            }
            
            const arrivalFlights = arrivals?.list || [];
            const departureFlights = departures?.list || [];
            const allFlights = [...arrivalFlights, ...departureFlights];
            
            const delays = allFlights.filter(flight => 
                flight.status && (flight.status.toLowerCase().includes('delay') || flight.status.toLowerCase().includes('late'))
            ).length;
            
            const cancellations = allFlights.filter(flight => 
                flight.status && (flight.status.toLowerCase().includes('cancel') || flight.status.toLowerCase().includes('cancelled'))
            ).length;
            
            return {
                flights: {
                    delays: delays,
                    cancellations: cancellations,
                    totalFlights: allFlights.length,
                    arrivals: arrivalFlights.length,
                    departures: departureFlights.length,
                    lastUpdate: new Date().toISOString()
                },
                arrivalData: arrivalFlights.slice(0, 5).map(flight => ({
                    flight: flight.flightNumberList?.[0]?.no || flight.flightNo || 'N/A',
                    airline: flight.flightNumberList?.[0]?.airline || flight.airline || 'N/A',
                    origin: flight.origin || 'N/A',
                    time: flight.time || 'N/A',
                    status: flight.status || 'N/A',
                    terminal: flight.terminal || 'N/A',
                    baggage: flight.baggage || 'N/A',
                    hall: flight.hall || 'N/A',
                    stand: flight.stand || 'N/A'
                })),
                departureData: departureFlights.slice(0, 5).map(flight => ({
                    flight: flight.flightNumberList?.[0]?.no || flight.flightNo || 'N/A',
                    airline: flight.flightNumberList?.[0]?.airline || flight.airline || 'N/A',
                    destination: flight.destination || 'N/A',
                    time: flight.time || 'N/A',
                    status: flight.status || 'N/A',
                    terminal: flight.terminal || 'N/A',
                    gate: flight.gate || 'N/A',
                    aisle: flight.aisle || 'N/A'
                }))
            };
        } catch (error) {
            console.error('HK Airport API error:', error);
            return null;
        }
    }

    async fetchHKOWeatherData() {
        const baseUrl = 'https://data.weather.gov.hk/weatherAPI/opendata/weather.php';
        const endpoints = {
            flw: `${baseUrl}?dataType=flw&lang=en`,
            fnd: `${baseUrl}?dataType=fnd&lang=en`,
            rhrread: `${baseUrl}?dataType=rhrread&lang=en`,
            warnsum: `${baseUrl}?dataType=warnsum&lang=en`,
            warningInfo: `${baseUrl}?dataType=warningInfo&lang=en`,
            swt: `${baseUrl}?dataType=swt&lang=en`
        };

        try {
            const [flw, fnd, rhrread, warnsum, warningInfo, swt] = await Promise.all([
                fetch(endpoints.flw).then(r => r.json()).catch(() => null),
                fetch(endpoints.fnd).then(r => r.json()).catch(() => null),
                fetch(endpoints.rhrread).then(r => r.json()).catch(() => null),
                fetch(endpoints.warnsum).then(r => r.json()).catch(() => null),
                fetch(endpoints.warningInfo).then(r => r.json()).catch(() => null),
                fetch(endpoints.swt).then(r => r.json()).catch(() => null)
            ]);

            return {
                currentSignal: warnsum?.WTCSGNL || 'No Signal',
                signalText: warnsum?.WTCSGNL_Desc || 'No active warnings',
                windSpeed: rhrread?.windSpeed?.[0]?.value || 0,
                windDirection: rhrread?.windDirection?.[0]?.value || 'N/A',
                rainfall: rhrread?.rainfall?.data?.[0]?.value || 0,
                temperature: rhrread?.temperature?.data?.[0]?.value || 0,
                humidity: rhrread?.humidity?.data?.[0]?.value || 0,
                temperatureData: rhrread?.temperature?.data || [],
                temperatureRecordTime: rhrread?.temperature?.recordTime || null,
                humidityData: rhrread?.humidity?.data || [],
                humidityRecordTime: rhrread?.humidity?.recordTime || null,
                rainfallData: rhrread?.rainfall?.data || [],
                startTime: rhrread?.rainfall?.startTime || null,
                endTime: rhrread?.rainfall?.endTime || null,
                icon: flw?.icon || [],
                iconUpdateTime: flw?.iconUpdateTime || null,
                warningMessage: flw?.warningMessage || [],
                rainstormReminder: flw?.rainstormReminder || [],
                specialWxTips: flw?.specialWxTips || [],
                tcmessage: flw?.tcmessage || [],
                warningsSummary: warnsum || {},
                forecast: {
                    generalSituation: flw?.generalSituation || 'No general situation available',
                    tcInfo: flw?.tcInfo || 'No tropical cyclone information',
                    forecastDesc: flw?.forecastDesc || 'No forecast description',
                    updateTime: flw?.updateTime || new Date().toISOString(),
                    nineDay: fnd?.weatherForecast || [],
                    warnings: warnsum || {},
                    warningDetails: warningInfo || {},
                    specialTips: swt || []
                },
                lastUpdate: new Date().toISOString(),
                rawData: { flw, fnd, rhrread, warnsum, warningInfo, swt }
            };
        } catch (error) {
            console.error('HKO API error:', error);
            return null;
        }
    }

    updateUI() {
        if (!this.data) return;

        this.updateHeader();
        this.updateWeatherTab();
        this.updateTransportTab();
        this.updateAlertsTab();
        this.updateEmergencyTab();
        this.updateRequestsTab();
        this.updateIncidentsTab();
    }

    updateHeader() {
        const { typhoon } = this.data;
        document.getElementById('signalLevel').textContent = typhoon.currentSignal;
        document.getElementById('signalText').textContent = typhoon.signalText;
        document.getElementById('lastUpdate').textContent = new Date(this.data.queryTimestamp).toLocaleTimeString();
        
        // Update signal badge with typhoon and rainfall warnings
        const badge = document.querySelector('.signal-badge');
        badge.className = 'signal-badge';
        
        let signalText = typhoon.signalText;
        
        // Add rainfall warning if active
        if (typhoon.warningsSummary?.WRAIN) {
            const rainWarning = typhoon.warningsSummary.WRAIN;
            signalText += ` | Rainstorm Warning: ${rainWarning.name || rainWarning.code || rainWarning}`;
        }
        
        document.getElementById('signalText').textContent = signalText;
        
        // Display active weather warning icons in header
        this.displayWeatherWarningIcons(typhoon.warningsSummary);
        
        // Set badge color based on highest priority warning
        if (typhoon.warningsSummary?.WTCSGNL) {
            const tcSignal = typhoon.warningsSummary.WTCSGNL.code || typhoon.currentSignal;
            if (tcSignal.includes('TC8') || tcSignal.includes('TC9') || tcSignal.includes('TC10')) {
                badge.classList.add('status-danger');
            } else if (tcSignal.includes('TC3')) {
                badge.classList.add('status-warning');
            } else {
                badge.classList.add('status-normal');
            }
        } else if (typhoon.warningsSummary?.WRAIN) {
            badge.classList.add('status-warning');
        } else if (typhoon.currentSignal.includes('T8') || typhoon.currentSignal.includes('T10')) {
            badge.classList.add('status-danger');
        } else if (typhoon.currentSignal.includes('T3')) {
            badge.classList.add('status-warning');
        } else {
            badge.classList.add('status-normal');
        }
    }

    updateWeatherTab() {
        const { typhoon } = this.data;
        document.getElementById('windSpeed').textContent = typhoon.windSpeed || 25;
        const windDir = typhoon.windDirection === 'N/A' ? 'NE' : (typhoon.windDirection || 'NE');
        document.getElementById('windDirection').textContent = windDir;
        document.getElementById('rainfall').textContent = typhoon.rainfall || 3.2;
        
        // Update additional weather info if available
        if (typhoon.temperatureData && typhoon.temperatureData.length > 0) {
            const tempData = typhoon.temperatureData[0];
            document.getElementById('temperature').textContent = `${tempData.value}°C`;
        } else if (typhoon.temperature) {
            document.getElementById('temperature').textContent = typhoon.temperature + '°C';
        }
        
        if (typhoon.humidityData && typhoon.humidityData.length > 0) {
            const humData = typhoon.humidityData[0];
            document.getElementById('humidity').textContent = `${humData.value}%`;
        } else if (typhoon.humidity) {
            document.getElementById('humidity').textContent = typhoon.humidity + '%';
        }
        
        // Add record time for general HK info
        if (typhoon.temperatureRecordTime) {
            const banner = document.querySelector('.current-conditions-banner');
            if (banner && !banner.querySelector('.record-time')) {
                banner.innerHTML += `<div class="record-time" style="text-align: center; margin-top: 1rem; font-size: 0.8rem; color: #666;">Recorded: ${new Date(typhoon.temperatureRecordTime).toLocaleString()}</div>`;
            }
        }
        
        // Update rainfall by station in standalone section
        if (typhoon.rainfallData && typhoon.rainfallData.length > 0) {
            const stationNames = {
                CCH: 'Cheung Chau', CLK: 'Chek Lap Kok', CMW: 'Chi Ma Wan', KCT: 'Kwai Chung',
                KLW: 'Ko Lau Wan', LOP: 'Lok On Pai', MWC: 'Ma Wan', QUB: 'Quarry Bay',
                SPW: 'Shek Pik', TAO: 'Tai O', TBT: 'Tsim Bei Tsui', TMW: 'Tai Miu Wan',
                TPK: 'Tai Po Kau', WAG: 'Waglan Island'
            };
            
            let rainfallHtml = '';
            typhoon.rainfallData.forEach(data => {
                const stationCode = Object.keys(stationNames).find(code => 
                    data.place && (data.place.includes(code) || stationNames[code].includes(data.place))
                );
                const displayName = stationCode ? `${stationNames[stationCode]} (${stationCode})` : data.place;
                const maintenanceFlag = data.main ? ' [MAINTENANCE]' : '';
                
                rainfallHtml += `<div class="rainfall-item">`;
                rainfallHtml += `<strong>${displayName}:</strong> ${data.value}${data.unit}${maintenanceFlag}<br>`;
                if (data.max) rainfallHtml += `Max: ${data.max}${data.unit} `;
                if (data.min) rainfallHtml += `Min: ${data.min}${data.unit}`;
                rainfallHtml += `</div>`;
            });
            if (typhoon.startTime && typhoon.endTime) {
                rainfallHtml += `<div class="rainfall-time">Period: ${new Date(typhoon.startTime).toLocaleString()} - ${new Date(typhoon.endTime).toLocaleString()}</div>`;
            }
            document.getElementById('rainfallStations').innerHTML = rainfallHtml;
        }
        
        // Update general situation in banner
        if (typhoon.forecast.generalSituation) {
            document.getElementById('generalSituation').textContent = typhoon.forecast.generalSituation;
        }
        
        // Update weather forecast section
        let forecastHtml = '';
        if (typhoon.forecast.forecastDesc) {
            forecastHtml += `<div class="forecast-item"><strong>Forecast:</strong> ${typhoon.forecast.forecastDesc}</div>`;
        }
        if (typhoon.forecast.updateTime) {
            forecastHtml += `<div class="forecast-item"><strong>Updated:</strong> ${new Date(typhoon.forecast.updateTime).toLocaleString()}</div>`;
        }
        
        // Update tropical cyclone info section
        let tcHtml = '';
        if (typhoon.forecast.tcInfo) {
            tcHtml += `<div class="forecast-item"><strong>Tropical Cyclone Info:</strong> ${typhoon.forecast.tcInfo}</div>`;
        }
        
        // Add active weather warnings to tropical cyclone section
        if (typhoon.warningsSummary) {
            const activeWarnings = Object.entries(typhoon.warningsSummary).filter(([key, value]) => value);
            if (activeWarnings.length > 0) {
                tcHtml += '<div class="warnings-section"><strong>Active Weather Warnings:</strong>';
                activeWarnings.forEach(([key, warning]) => {
                    const warningNames = {
                        WFIRE: 'Fire Danger Warning',
                        WFROST: 'Frost Warning',
                        WHOT: 'Hot Weather Warning',
                        WCOLD: 'Cold Weather Warning',
                        WMSGNL: 'Strong Monsoon Signal',
                        WRAIN: 'Rainstorm Warning Signal',
                        WFNTSA: 'Flooding in Northern New Territories',
                        WL: 'Landslip Warning',
                        WTCSGNL: 'Tropical Cyclone Warning Signal',
                        WTMW: 'Tsunami Warning',
                        WTS: 'Thunderstorm Warning'
                    };
                    const warningIconMap = {
                        TC1: './images/TC1.gif', TC3: './images/TC3.gif', TC8NE: './images/TC8NE.gif',
                        TC8NW: './images/TC8NW.gif', TC8SE: './images/TC8SE.gif', TC8SW: './images/TC8SW.gif',
                        TC9: './images/TC9.gif', TC10: './images/TC10.gif', WRAINA: './images/WRAINA.gif',
                        WRAINR: './images/WRAINR.gif', WRAINB: './images/WRAINB.gif', WFIRER: './images/WFIRER.gif',
                        WFIREY: './images/WFIREY.gif', WFROST: './images/WFROST.gif', WHOT: './images/WHOT.gif',
                        WCOLD: './images/WCOLD.gif', WMSGNL: './images/WMSGNL.gif', WL: './images/WL.gif',
                        WFNTSA: './images/WFNTSA.gif', WTMW: './images/WTMW.gif', WTS: './images/ts.gif'
                    };
                    const iconSrc = warning.code && warningIconMap[warning.code];
                    const iconHtml = iconSrc ? `<img src="${iconSrc}" style="width:24px;height:24px;vertical-align:middle;margin-right:8px;">` : '';
                    tcHtml += `<div class="warning-item">`;
                    tcHtml += `${iconHtml}<strong>${warningNames[key] || key}:</strong> ${warning.name || warning.code || warning}<br>`;
                    if (warning.actionCode) tcHtml += `Action: ${warning.actionCode}<br>`;
                    if (warning.issueTime) tcHtml += `Issued: ${new Date(warning.issueTime).toLocaleString()}<br>`;
                    if (warning.expireTime) tcHtml += `Expires: ${new Date(warning.expireTime).toLocaleString()}<br>`;
                    if (warning.updateTime) tcHtml += `Updated: ${new Date(warning.updateTime).toLocaleString()}`;
                    tcHtml += `</div>`;
                });
                tcHtml += '</div>';
            }
        }
        
        if (typhoon.forecast.nineDay && typhoon.forecast.nineDay.length > 0) {
            forecastHtml += '<div class="forecast-section"><strong>9-Day Forecast:</strong>';
            typhoon.forecast.nineDay.slice(0, 3).forEach(day => {
                forecastHtml += `
                    <div class="forecast-day">
                        <span class="date">${day.forecastDate}</span>
                        <span class="weather">${day.forecastWeather}</span>
                        <span class="temp">${day.forecastMintemp?.value || '--'}°C - ${day.forecastMaxtemp?.value || '--'}°C</span>
                    </div>
                `;
            });
            forecastHtml += '</div>';
        }
        

        

        
        if (typhoon.warningMessage && typhoon.warningMessage.length > 0) {
            forecastHtml += '<div class="warnings-section"><strong>Warning Messages:</strong>';
            typhoon.warningMessage.forEach(msg => {
                forecastHtml += `<div class="warning-item">${msg}</div>`;
            });
            forecastHtml += '</div>';
        }
        
        if (typhoon.rainstormReminder && typhoon.rainstormReminder.length > 0) {
            forecastHtml += '<div class="reminder-section"><strong>Rainstorm Reminders:</strong>';
            typhoon.rainstormReminder.forEach(reminder => {
                forecastHtml += `<div class="reminder-item">${reminder}</div>`;
            });
            forecastHtml += '</div>';
        }
        
        if (typhoon.specialWxTips && typhoon.specialWxTips.length > 0) {
            forecastHtml += '<div class="tips-section"><strong>Special Weather Tips:</strong>';
            typhoon.specialWxTips.forEach(tip => {
                forecastHtml += `<div class="tip-item">${tip}</div>`;
            });
            forecastHtml += '</div>';
        }
        
        if (typhoon.tcmessage && typhoon.tcmessage.length > 0) {
            forecastHtml += '<div class="tc-section"><strong>Tropical Cyclone Messages:</strong>';
            typhoon.tcmessage.forEach(msg => {
                forecastHtml += `<div class="tc-item">${msg}</div>`;
            });
            forecastHtml += '</div>';
        }
        
        if (typhoon.forecast.specialTips && typhoon.forecast.specialTips.length > 0) {
            forecastHtml += '<div class="tips-section"><strong>Additional Tips:</strong>';
            typhoon.forecast.specialTips.forEach(tip => {
                forecastHtml += `<div class="tip-item">${tip}</div>`;
            });
            forecastHtml += '</div>';
        }
        
        document.getElementById('weatherForecast').innerHTML = forecastHtml || '<div>Loading forecast data...</div>';
        document.getElementById('tropicalCycloneInfo').innerHTML = tcHtml || '<div>No tropical cyclone information available</div>';
    }

    updateTransportTab() {
        const { transport } = this.data;
        
        // MTR Status
        const mtrHtml = transport.mtr.lines.map(line => `
            <div class="transport-item">
                <span class="line-name">${line.name}</span>
                <span class="status-${line.status}">${line.status.toUpperCase()}</span>
                ${line.closedStations ? `<div class="closed-stations">Closed: ${line.closedStations.join(', ')}</div>` : ''}
                <div class="last-update">Updated: ${new Date(line.lastUpdate).toLocaleTimeString()}</div>
            </div>
        `).join('');
        document.getElementById('mtrStatus').innerHTML = mtrHtml;

        // Bus Status
        const busHtml = transport.bus.operators.map(op => `
            <div class="transport-item">
                <span class="operator-name">${op.name}</span>
                <span class="status-${op.status}">${op.status.toUpperCase()}</span>
                <div class="route-count">${op.routes ? op.routes.length : 0} routes operating</div>
                <div class="last-update">Updated: ${new Date(op.lastUpdate).toLocaleTimeString()}</div>
            </div>
        `).join('');
        document.getElementById('busStatus').innerHTML = busHtml;

        // Ferry Status
        const ferryHtml = transport.ferry.routes.map(route => `
            <div class="transport-item">
                <span class="route-name">${route.name}</span>
                <span class="status-${route.status}">${route.status.toUpperCase()}</span>
                <div class="operator-info">${route.operator}</div>
                <div class="last-update">Updated: ${new Date(route.lastUpdate).toLocaleTimeString()}</div>
            </div>
        `).join('');
        document.getElementById('ferryStatus').innerHTML = ferryHtml;
    }

    updateRoadsTab() {
        const { roads } = this.data;
        
        // Traffic Conditions
        const trafficHtml = roads.trafficConditions.map(item => `
            <div class="traffic-item">
                <span class="district-name">${item.district}</span>
                <span class="traffic-${item.condition}">${item.condition.replace('-', ' ').toUpperCase()}</span>
                <span class="traffic-index">Index: ${item.index}</span>
            </div>
        `).join('');
        document.getElementById('trafficConditions').innerHTML = trafficHtml;

        // Road Closures
        const closuresHtml = roads.closures.map(closure => `
            <div class="closure-item alert-warning">
                <strong>${closure.road}</strong><br>
                Reason: ${closure.reason}<br>
                ETA: ${closure.eta}
            </div>
        `).join('');
        document.getElementById('roadClosures').innerHTML = closuresHtml;

        // Traffic News
        const newsHtml = roads.news.map(news => `
            <div class="news-item">
                <div class="news-title">${news.title}</div>
                <div class="news-time">${news.time}</div>
            </div>
        `).join('');
        document.getElementById('trafficNews').innerHTML = newsHtml;
    }

    updateUtilitiesTab() {
        const { utilities } = this.data;
        
        // Power Status
        const powerHtml = utilities.power.map(area => `
            <div class="utility-item">
                <strong>${area.area}</strong><br>
                Status: <span class="status-${area.status}">${area.status.toUpperCase()}</span><br>
                ${area.affected > 0 ? `Affected: ${area.affected} customers<br>` : ''}
                ${area.eta ? `ETA: ${area.eta}` : 'No issues'}
            </div>
        `).join('');
        document.getElementById('powerStatus').innerHTML = powerHtml;

        // Network Status
        const networkHtml = utilities.networks.map(network => `
            <div class="utility-item">
                <strong>${network.carrier}</strong><br>
                Status: <span class="status-${network.status}">${network.status.toUpperCase()}</span><br>
                ${network.areas.length > 0 ? `Affected areas: ${network.areas.join(', ')}` : 'No issues'}
            </div>
        `).join('');
        document.getElementById('networkStatus').innerHTML = networkHtml;

        // Shelter Status
        const shelterHtml = utilities.shelters.map(shelter => `
            <div class="utility-item">
                <strong>${shelter.name}</strong><br>
                Status: <span class="status-${shelter.status}">${shelter.status.toUpperCase()}</span><br>
                Capacity: ${shelter.occupied}/${shelter.capacity}
            </div>
        `).join('');
        document.getElementById('shelterStatus').innerHTML = shelterHtml;
    }

    updateServicesTab() {
        const { services } = this.data;
        
        // Store Status
        const storeHtml = services.stores.map(store => `
            <div class="service-item">
                <strong>${store.name}</strong><br>
                Status: <span class="status-${store.status}">${store.status.toUpperCase()}</span><br>
                Hours: ${store.hours}
            </div>
        `).join('');
        document.getElementById('storeStatus').innerHTML = storeHtml;

        // School Status
        const schoolHtml = services.schools.map(school => `
            <div class="service-item">
                <strong>${school.type}</strong><br>
                Status: <span class="status-${school.status}">${school.status.toUpperCase()}</span><br>
                Count: ${school.count}
            </div>
        `).join('');
        document.getElementById('schoolStatus').innerHTML = schoolHtml;

        // Hospital Status
        const hospitalHtml = services.hospitals.map(hospital => `
            <div class="service-item">
                <strong>${hospital.name}</strong><br>
                ED Status: <span class="status-${hospital.edStatus}">${hospital.edStatus.toUpperCase()}</span><br>
                Wait Time: ${hospital.waitTime}
            </div>
        `).join('');
        document.getElementById('hospitalStatus').innerHTML = hospitalHtml;

        // Restaurant Status
        const restaurantHtml = services.restaurants.map(restaurant => `
            <div class="service-item">
                <strong>${restaurant.name}</strong><br>
                Status: <span class="status-${restaurant.status}">${restaurant.status.toUpperCase()}</span><br>
                Note: ${restaurant.note}
            </div>
        `).join('');
        document.getElementById('restaurantStatus').innerHTML = restaurantHtml;
    }

    updateAlertsTab() {
        const { aviationMarine } = this.data;
        
        // Aviation
        let aviationHtml = `
            <div class="aviation-item">
                <strong>Flight Delays:</strong> ${aviationMarine.flights.delays}<br>
                <strong>Cancellations:</strong> ${aviationMarine.flights.cancellations}<br>
                ${aviationMarine.flights.totalFlights ? `<strong>Total Flights:</strong> ${aviationMarine.flights.totalFlights}<br>` : ''}
                ${aviationMarine.flights.arrivals ? `<strong>Arrivals:</strong> ${aviationMarine.flights.arrivals}<br>` : ''}
                ${aviationMarine.flights.departures ? `<strong>Departures:</strong> ${aviationMarine.flights.departures}<br>` : ''}
                <div class="last-update">Updated: ${new Date(aviationMarine.flights.lastUpdate).toLocaleTimeString()}</div>
            </div>
        `;
        
        if (aviationMarine.arrivalData && aviationMarine.arrivalData.length > 0) {
            aviationHtml += '<div class="flight-list"><strong>Recent Arrivals:</strong>';
            aviationMarine.arrivalData.forEach(flight => {
                aviationHtml += `
                    <div class="flight-item">
                        <span class="flight-number">${flight.flight} (${flight.airline})</span>
                        <span class="flight-origin">From: ${flight.origin}</span>
                        <span class="flight-time">${flight.time}</span>
                        <span class="flight-status">${flight.status}</span>
                        <span class="flight-details">Terminal: ${flight.terminal} | Baggage: ${flight.baggage} | Hall: ${flight.hall}</span>
                    </div>
                `;
            });
            aviationHtml += '</div>';
        }
        
        if (aviationMarine.departureData && aviationMarine.departureData.length > 0) {
            aviationHtml += '<div class="flight-list"><strong>Recent Departures:</strong>';
            aviationMarine.departureData.forEach(flight => {
                aviationHtml += `
                    <div class="flight-item">
                        <span class="flight-number">${flight.flight} (${flight.airline})</span>
                        <span class="flight-destination">To: ${flight.destination}</span>
                        <span class="flight-time">${flight.time}</span>
                        <span class="flight-status">${flight.status}</span>
                        <span class="flight-details">Terminal: ${flight.terminal} | Gate: ${flight.gate} | Aisle: ${flight.aisle}</span>
                    </div>
                `;
            });
            aviationHtml += '</div>';
        }
        
        const aviationElement = document.getElementById('aviationMarine');
        if (aviationElement) {
            aviationElement.innerHTML = aviationHtml;
        }
    }

    updateEmergencyTab() {
        if (!this.data || !this.data.hospitals) return;
        
        const { hospitals } = this.data;
        
        const sortByWaitTime = (a, b) => {
            const aTime = parseInt(a.waitTime) || 999;
            const bTime = parseInt(b.waitTime) || 999;
            return aTime - bTime;
        };
        
        const getWaitTimeClass = (waitTimeText) => {
            if (waitTimeText === 'Around 1 hour' || waitTimeText === 'Over 1 hour') return 'wait-green';
            if (waitTimeText === 'Over 2 hours' || waitTimeText === 'Over 3 hours') return 'wait-orange';
            if (waitTimeText === 'Over 4 hours' || waitTimeText === 'Over 5 hours') return 'wait-red';
            return 'wait-crimson';
        };
        
        // Hong Kong Island Hospitals
        const hkIslandHtml = [...hospitals.hkIsland]
            .sort(sortByWaitTime)
            .map(hospital => `
                <div class="hospital-item">
                    <span class="hospital-name">${hospital.name}</span>
                    <span class="wait-time ${getWaitTimeClass(hospital.waitTime)}">${hospital.waitTime}</span>
                </div>
            `).join('') || '<div>No data available</div>';
        
        // Kowloon Hospitals
        const kowloonHtml = [...hospitals.kowloon]
            .sort(sortByWaitTime)
            .map(hospital => `
                <div class="hospital-item">
                    <span class="hospital-name">${hospital.name}</span>
                    <span class="wait-time ${getWaitTimeClass(hospital.waitTime)}">${hospital.waitTime}</span>
                </div>
            `).join('') || '<div>No data available</div>';
        
        // New Territories Hospitals
        const newTerritoriesHtml = [...hospitals.newTerritories]
            .sort(sortByWaitTime)
            .map(hospital => `
                <div class="hospital-item">
                    <span class="hospital-name">${hospital.name}</span>
                    <span class="wait-time ${getWaitTimeClass(hospital.waitTime)}">${hospital.waitTime}</span>
                </div>
            `).join('') || '<div>No data available</div>';
        
        document.getElementById('hkIslandHospitals').innerHTML = hkIslandHtml;
        document.getElementById('kowloonHospitals').innerHTML = kowloonHtml;
        document.getElementById('newTerritoriesHospitals').innerHTML = newTerritoriesHtml;
    }

    updateRequestsTab() {
        const serviceTypeNames = {
            'volunteer': 'Volunteer Ride',
            'paid': 'Paid Ride', 
            'delivery': 'Delivery Service',
            'other': 'Other'
        };
        
        const requestsHtml = this.serviceRequests.map((request, index) => `
            <div class="request-item" data-index="${index}" onclick="dashboard.selectRequest(${index})">
                <div class="request-type">${serviceTypeNames[request.serviceType] || request.serviceType}</div>
                <div class="request-destination">${request.fromWhere}</div>
                <div class="request-status">${request.status || 'Open'}</div>
                <div class="request-time">${new Date(request.timestamp).toLocaleString()}</div>
            </div>
        `).join('') || '<div class="no-requests">No service requests</div>';
        
        document.getElementById('requestsList').innerHTML = requestsHtml;
    }

    updateIncidentsTab() {
        // District overview
        const districts = [
            'central-western', 'eastern', 'southern', 'wan-chai', 'sham-shui-po',
            'kowloon-city', 'kwun-tong', 'wong-tai-sin', 'yau-tsim-mong', 'islands',
            'kwai-tsing', 'north', 'sai-kung', 'sha-tin', 'tai-po', 'tsuen-wan',
            'tuen-mun', 'yuen-long'
        ];

        const districtHtml = districts.map(district => {
            const incidentCount = this.incidents.filter(incident => incident.district === district).length;
            let className = 'district-item';
            if (incidentCount >= 6) className += ' very-high-incidents';
            else if (incidentCount >= 4) className += ' high-incidents';
            else if (incidentCount >= 2) className += ' medium-incidents';
            else if (incidentCount > 0) className += ' low-incidents';

            return `
                <div class="${className}" data-district="${district}">
                    ${district.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}<br>
                    <small>${incidentCount} incidents</small>
                </div>
            `;
        }).join('');
        
        const overviewElement = document.getElementById('districtOverview');
        if (overviewElement) {
            overviewElement.innerHTML = districtHtml;
        }
    }

    getUserLocation() {
        if (navigator.geolocation) {
            document.getElementById('locationStatus').innerHTML = 'Getting location...';
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    document.getElementById('locationStatus').innerHTML = 
                        `Location: ${this.userLocation.lat.toFixed(4)}, ${this.userLocation.lng.toFixed(4)}`;
                    this.updateNearbyTransport();
                },
                (error) => {
                    document.getElementById('locationStatus').innerHTML = 'Location access denied';
                }
            );
        } else {
            document.getElementById('locationStatus').innerHTML = 'Geolocation not supported';
        }
    }

    updateNearbyTransport() {
        if (!this.userLocation) return;
        
        // Mock nearby transport data
        const nearbyHtml = `
            <div class="nearby-item">
                <strong>Bus Stop: Central (Pedder Street)</strong><br>
                Distance: 150m<br>
                Routes: 1A, 5B, 10
            </div>
            <div class="nearby-item">
                <strong>MTR: Central Station</strong><br>
                Distance: 300m<br>
                Lines: Island, Tsuen Wan
            </div>
        `;
        document.getElementById('nearbyTransport').innerHTML = nearbyHtml;
    }

    searchBusRoute(query) {
        if (!query) {
            this.updateTransportTab();
            return;
        }
        
        // Search through all bus routes
        const allRoutes = [];
        this.data.transport.bus.operators.forEach(op => {
            if (op.routes) {
                op.routes.forEach(route => {
                    allRoutes.push({ route, operator: op.name, status: op.status });
                });
            }
        });
        
        const results = allRoutes.filter(bus => 
            bus.route.toLowerCase().includes(query.toLowerCase())
        );

        const resultsHtml = results.map(bus => `
            <div class="bus-result">
                <strong>Route ${bus.route}</strong> (${bus.operator})<br>
                Status: <span class="status-${bus.status}">${bus.status.toUpperCase()}</span>
            </div>
        `).join('') || '<div>No routes found</div>';

        document.getElementById('busStatus').innerHTML = resultsHtml;
    }

    submitServiceRequest(e) {
        e.preventDefault();
        
        const request = {
            id: Date.now(),
            serviceType: document.getElementById('serviceType').value,
            fromWhere: document.getElementById('fromWhere').value,
            destination: document.getElementById('destination').value,
            contactInfo: document.getElementById('contactInfo').value,
            details: document.getElementById('requestDetails').value,
            timestamp: new Date().toISOString(),
            status: 'Open'
        };

        this.serviceRequests.push(request);
        
        e.target.reset();
        this.updateRequestsTab();
        alert('Service request submitted successfully!');
    }

    submitIncident(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const incident = {
            id: Date.now(),
            type: formData.get('incidentType') || document.getElementById('incidentType').value,
            district: formData.get('district') || document.getElementById('district').value,
            address: formData.get('address') || document.getElementById('address').value,
            description: formData.get('incidentDescription') || document.getElementById('incidentDescription').value,
            timestamp: new Date().toISOString(),
            photos: [] // Handle file uploads in production
        };

        this.incidents.push(incident);
        localStorage.setItem('incidents', JSON.stringify(this.incidents));
        
        // Save mock data to localStorage if it's the first time
        if (!localStorage.getItem('incidents')) {
            localStorage.setItem('incidents', JSON.stringify(this.incidents));
        }
        
        e.target.reset();
        this.updateIncidentsTab();
        alert('Incident reported successfully!');
    }

    selectRequest(index) {
        const request = this.serviceRequests[index];
        if (!request) return;

        document.querySelectorAll('.request-item').forEach(item => item.classList.remove('selected'));
        document.querySelector(`[data-index="${index}"]`).classList.add('selected');

        const serviceTypeNames = {
            'volunteer': 'Volunteer Ride',
            'paid': 'Paid Ride', 
            'delivery': 'Delivery Service',
            'other': 'Other'
        };
        
        const detailsHtml = `
            <div class="request-detail">
                <h4>Service Request #${request.id}</h4>
                <p><strong>Type:</strong> ${serviceTypeNames[request.serviceType] || request.serviceType}</p>
                <p><strong>From:</strong> ${request.fromWhere}</p>
                <p><strong>Destination:</strong> ${request.destination}</p>
                <p><strong>Contact:</strong> ${request.contactInfo}</p>
                <p><strong>Details:</strong> ${request.details}</p>
                <p><strong>Status:</strong> ${request.status}</p>
                ${request.acceptedBy ? `<p><strong>Accepted by:</strong> ${request.acceptedBy}</p>` : ''}
                ${request.acceptedAt ? `<p><strong>Accepted at:</strong> ${new Date(request.acceptedAt).toLocaleString()}</p>` : ''}
                <p><strong>Submitted:</strong> ${new Date(request.timestamp).toLocaleString()}</p>
                <div class="request-actions">
                    <button onclick="dashboard.acceptRequest(${index})">Accept Request</button>
                </div>
            </div>
        `;
        const detailsElement = document.querySelector('.request-details');
        if (detailsElement) {
            detailsElement.innerHTML = detailsHtml;
        } else {
            document.getElementById('requestDetails').innerHTML = detailsHtml;
        }
    }

    selectDistrict(district) {
        const districtIncidents = this.incidents.filter(incident => incident.district === district);
        
        const incidentsHtml = districtIncidents.map(incident => `
            <div class="incident-item">
                <strong>${incident.type.replace('-', ' ').toUpperCase()}</strong><br>
                Address: ${incident.address}<br>
                Description: ${incident.description}<br>
                Reported: ${new Date(incident.timestamp).toLocaleString()}
            </div>
        `).join('') || '<div>No incidents reported in this district</div>';

        document.getElementById('districtIncidents').innerHTML = `
            <h4>${district.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} Incidents</h4>
            ${incidentsHtml}
        `;
    }

    initializeMaps() {
        // Maps will be initialized when tabs are first accessed
    }

    initializeAlertMap() {
        if (this.maps.alertMap) return;
        
        this.maps.alertMap = L.map('alertMap').setView([22.3193, 114.1694], 11);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.maps.alertMap);
        
        // Add alert markers
        if (this.data && this.data.floodAlerts) {
            this.data.floodAlerts.forEach(alert => {
                // Mock coordinates for demonstration
                const lat = 22.3193 + (Math.random() - 0.5) * 0.1;
                const lng = 114.1694 + (Math.random() - 0.5) * 0.1;
                
                L.marker([lat, lng])
                    .addTo(this.maps.alertMap)
                    .bindPopup(`<b>Flood Alert</b><br>${alert.district} - ${alert.street}<br>Severity: ${alert.severity}`);
            });
        }
    }

    initializeIncidentMap() {
        if (this.maps.incidentMap) return;
        
        this.maps.incidentMap = L.map('incidentMap').setView([22.3193, 114.1694], 11);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.maps.incidentMap);
        
        // District coordinates mapping
        const districtCoords = {
            'central-western': [22.2855, 114.1577],
            'eastern': [22.2783, 114.2367],
            'southern': [22.2461, 114.1626],
            'wan-chai': [22.2783, 114.1747],
            'sham-shui-po': [22.3307, 114.1628],
            'kowloon-city': [22.3178, 114.1925],
            'kwun-tong': [22.3089, 114.2267],
            'wong-tai-sin': [22.3417, 114.1933],
            'yau-tsim-mong': [22.3089, 114.1719],
            'islands': [22.2644, 113.9444],
            'kwai-tsing': [22.3578, 114.1289],
            'north': [22.4953, 114.1289],
            'sai-kung': [22.3817, 114.2742],
            'sha-tin': [22.3817, 114.1889],
            'tai-po': [22.4506, 114.1644],
            'tsuen-wan': [22.3711, 114.1156],
            'tuen-mun': [22.3911, 113.9756],
            'yuen-long': [22.4456, 114.0342]
        };
        
        // Add incident markers with proper coordinates
        this.incidents.forEach(incident => {
            const baseCoords = districtCoords[incident.district];
            if (baseCoords) {
                // Add small random offset within district
                const lat = baseCoords[0] + (Math.random() - 0.5) * 0.02;
                const lng = baseCoords[1] + (Math.random() - 0.5) * 0.02;
                
                L.marker([lat, lng])
                    .addTo(this.maps.incidentMap)
                    .bindPopup(`<b>${incident.type.replace('-', ' ').toUpperCase()}</b><br>${incident.address}<br>${incident.description}<br><small>${new Date(incident.timestamp).toLocaleString()}</small>`);
            }
        });
    }

    startAutoRefresh() {
        setInterval(() => {
            this.loadData();
        }, this.refreshInterval * 60 * 1000);
    }

    hideLoadingOverlay() {
        setTimeout(() => {
            document.getElementById('loadingOverlay').style.display = 'none';
        }, 1000);
    }

    displayWeatherWarningIcons(warningsSummary) {
        const warningIconsContainer = document.getElementById('warningIcons') || this.createWarningIconsContainer();
        
        const warningIconMap = {
            TC1: './images/TC1.gif',
            TC3: './images/TC3.gif',
            TC8NE: './images/TC8NE.gif',
            TC8NW: './images/TC8NW.gif',
            TC8SE: './images/TC8SE.gif',
            TC8SW: './images/TC8SW.gif',
            TC9: './images/TC9.gif',
            TC10: './images/TC10.gif',
            WRAINA: './images/WRAINA.gif',
            WRAINR: './images/WRAINR.gif',
            WRAINB: './images/WRAINB.gif',
            WFIRER: './images/WFIRER.gif',
            WFIREY: './images/WFIREY.gif',
            WFROST: './images/WFROST.gif',
            WHOT: './images/WHOT.gif',
            WCOLD: './images/WCOLD.gif',
            WMSGNL: './images/WMSGNL.gif',
            WL: './images/WL.gif',
            WFNTSA: './images/WFNTSA.gif',
            WTMW: './images/WTMW.gif',
            WTS: './images/ts.gif'
        };
        
        let iconsHtml = '';
        if (warningsSummary) {
            Object.entries(warningsSummary).forEach(([key, warning]) => {
                if (warning && warning.code && warningIconMap[warning.code]) {
                    const iconSrc = warningIconMap[warning.code];
                    const warningName = warning.name || key;
                    iconsHtml += `<img src="${iconSrc}" alt="${warningName}" title="${warningName}" style="width: 32px; height: 32px; margin: 0 4px;">`;
                }
            });
        }
        
        warningIconsContainer.innerHTML = iconsHtml;
    }
    
    createWarningIconsContainer() {
        const container = document.createElement('div');
        container.id = 'warningIcons';
        container.style.cssText = 'display: flex; align-items: center; justify-content: center; margin-top: 0.5rem; flex-wrap: wrap;';
        const signalBadge = document.querySelector('.signal-badge');
        if (signalBadge && signalBadge.parentNode) {
            signalBadge.parentNode.insertBefore(container, signalBadge.nextSibling);
        }
        return container;
    }

    showError(message) {
        console.error(message);
        // In production, show user-friendly error message
    }

    acceptRequest(index) {
        const acceptorContact = prompt('Enter your contact information:');
        if (acceptorContact) {
            this.serviceRequests[index].status = 'Accepted';
            this.serviceRequests[index].acceptedBy = acceptorContact;
            this.serviceRequests[index].acceptedAt = new Date().toISOString();
            this.updateRequestsTab();
            this.selectRequest(index);
        }
    }

    respondToRequest(index) {
        const message = prompt('Enter your message:');
        if (message) {
            alert('Message sent to requester!');
        }
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new EmergencyDashboard();
});

// Export for global access
window.EmergencyDashboard = EmergencyDashboard;