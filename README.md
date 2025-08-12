# Melbourne Weather Data Analysis Dashboard

A comprehensive web-based dashboard for analyzing Melbourne's 2024 weather patterns using data from multiple weather stations.

## 🌦️ Project Overview

This project provides an interactive analysis of Melbourne's weather data, featuring:
- Multi-station weather data comparison (Melbourne Main vs Viewbank)
- Interactive visualizations using Chart.js
- Statistical analysis including correlation and hypothesis testing
- Responsive web design for all devices
- Comprehensive insights into seasonal patterns and extreme weather events

## 📊 Features

### Data Analysis
- **Temperature Analysis**: Monthly trends and seasonal variations
- **Precipitation Patterns**: Rainfall distribution and intensity analysis
- **Multi-Station Comparison**: Microclimate variations across stations
- **Extreme Weather Events**: Heat waves, cold snaps, and heavy rainfall analysis
- **Statistical Insights**: Correlation analysis and hypothesis testing

### Interactive Visualizations
- Monthly temperature trend charts
- Precipitation distribution charts
- Station comparison bar charts
- Temperature vs pressure correlation plots
- Seasonal radar charts

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript
- **Visualization**: Chart.js
- **Styling**: Custom CSS with responsive design
- **Data Analysis**: R (for backend analysis)
- **Fonts**: Google Fonts (Inter)
- **Icons**: Font Awesome

## 📁 Project Structure

```
melbourne-weather-website/
├── index.html              # Main dashboard page
├── css/
│   └── style.css           # Responsive styling
├── js/
│   └── main.js             # Chart initialization and interactions
├── assets/                 # Additional assets (if any)
├── analysis_temp.ipynb     # R analysis notebook
├── melbourne_weather_data_analysis.txt
├── melbourne_weather_complete_analysis.txt
├── past_data_melb_viewbank_station.csv
└── past_data_melb.csv
```

## 🚀 Live Demo

Visit the live dashboard: [Melbourne Weather Analysis](https://sam0502.github.io/weather_data_dashboard/)

## 📈 Key Findings

- **Temperature Variations**: 11.7°C difference between summer (20.3°C) and winter (8.6°C) averages
- **Station Differences**: Viewbank station consistently 0.3°C warmer than Melbourne Main
- **Precipitation Patterns**: 65% light rain, 25% moderate, 10% heavy rainfall events
- **Extreme Weather**: More temperature extremes recorded at inland Viewbank station
- **Seasonal Characteristics**: Distinct pressure and wind patterns across seasons

## 🔧 Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Sam0502/weather_data_dashboard.git
   cd weather_data_dashboard
   ```

2. Serve the files locally:
   ```bash
   python -m http.server 8000
   ```

3. Open your browser and navigate to `http://localhost:8000`

## 📊 Data Sources

- Melbourne Main Weather Station (2024 daily observations)
- Viewbank Weather Station (2024 daily observations)
- Variables: Temperature, precipitation, wind, atmospheric pressure

## 🔍 Analysis Methodology

1. **Data Cleaning**: Handled missing values and outliers
2. **Descriptive Statistics**: Calculated means, medians, and distributions
3. **Inferential Statistics**: Hypothesis testing and correlation analysis
4. **Visualization**: Interactive charts for pattern identification
5. **Multi-Station Analysis**: Comparative analysis across locations

## 📝 Data Limitations

- Single year temporal coverage (2024 only)
- Limited spatial representation (2 stations)
- Missing values in some variables (snow: 93.7% missing)
- Measurement uncertainties in extreme conditions

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Sam** - *Initial work* - [Sam0502](https://github.com/Sam0502)

## 🙏 Acknowledgments

- Weather data provided by Australian Bureau of Meteorology
- Chart.js library for interactive visualizations
- Font Awesome for icons
- Google Fonts for typography

---

*Created for educational and research purposes to demonstrate weather data analysis techniques and web development skills.*
