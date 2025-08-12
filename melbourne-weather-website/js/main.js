// Melbourne Weather Analysis JavaScript - Simplified Version

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, starting initialization...');
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Check for Chart.js and initialize charts
    if (typeof Chart !== 'undefined') {
        console.log('Chart.js is loaded, version:', Chart.version);
        initializeCharts();
    } else {
        console.log('Chart.js not available, retrying...');
        // Retry loading charts
        setTimeout(() => {
            if (typeof Chart !== 'undefined') {
                console.log('Chart.js loaded on retry');
                initializeCharts();
            } else {
                console.error('Chart.js failed to load');
                showChartError();
            }
        }, 2000);
    }

    // Initialize other features
    initializeInteractiveFeatures();
});

function initializeCharts() {
    console.log('Initializing all charts...');
    
    // Temperature Chart
    createTemperatureChart();
    
    // Precipitation Chart  
    createPrecipitationChart();
    
    // Station Comparison Chart
    createStationComparisonChart();
    
    // Correlation Chart
    createCorrelationChart();
    
    // Seasonal Chart
    createSeasonalChart();
}

function createTemperatureChart() {
    const ctx = document.getElementById('temperatureChart');
    if (!ctx) {
        console.error('Temperature chart canvas not found');
        return;
    }

    try {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Melbourne Main',
                    data: [22.1, 21.8, 18.9, 15.2, 11.8, 8.9, 8.4, 9.7, 12.8, 16.2, 18.5, 20.8],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Viewbank',
                    data: [22.4, 22.1, 19.2, 15.5, 12.1, 9.2, 8.7, 10.0, 13.1, 16.5, 18.8, 21.1],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Monthly Average Temperature Comparison',
                        font: { size: 16, weight: 'bold' }
                    },
                    legend: { position: 'top' }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 5,
                        max: 25,
                        title: { display: true, text: 'Temperature (°C)' }
                    },
                    x: {
                        title: { display: true, text: 'Month' }
                    }
                }
            }
        });
        console.log('Temperature chart created successfully');
    } catch (error) {
        console.error('Error creating temperature chart:', error);
    }
}

function createPrecipitationChart() {
    const ctx = document.getElementById('precipitationChart');
    if (!ctx) {
        console.error('Precipitation chart canvas not found');
        return;
    }

    try {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Light Rain (0-5mm)', 'Moderate Rain (5-15mm)', 'Heavy Rain (15-25mm)', 'Very Heavy Rain (>25mm)'],
                datasets: [{
                    label: 'Number of Days',
                    data: [145, 56, 22, 11],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                    ],
                    borderColor: [
                        'rgb(59, 130, 246)',
                        'rgb(16, 185, 129)',
                        'rgb(245, 158, 11)',
                        'rgb(239, 68, 68)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Precipitation Distribution by Intensity',
                        font: { size: 16, weight: 'bold' }
                    },
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: { display: true, text: 'Number of Days' }
                    },
                    x: {
                        title: { display: true, text: 'Precipitation Category' }
                    }
                }
            }
        });
        console.log('Precipitation chart created successfully');
    } catch (error) {
        console.error('Error creating precipitation chart:', error);
    }
}

function createStationComparisonChart() {
    const ctx = document.getElementById('stationComparisonChart');
    if (!ctx) {
        console.error('Station comparison chart canvas not found');
        return;
    }

    try {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Hot Days (≥35°C)', 'Cold Days (≤0°C)', 'Heavy Rain Days (≥25mm)', 'Mean Temperature (°C)'],
                datasets: [{
                    label: 'Melbourne Main',
                    data: [15, 17, 5, 14.2],
                    backgroundColor: 'rgba(37, 99, 235, 0.8)',
                    borderColor: '#2563eb',
                    borderWidth: 1
                }, {
                    label: 'Viewbank',
                    data: [18, 22, 6, 14.5],
                    backgroundColor: 'rgba(16, 185, 129, 0.8)',
                    borderColor: '#10b981',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Extreme Weather Events and Temperature Comparison',
                        font: { size: 16, weight: 'bold' }
                    },
                    legend: { position: 'top' }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: { display: true, text: 'Count / Temperature' }
                    }
                }
            }
        });
        console.log('Station comparison chart created successfully');
    } catch (error) {
        console.error('Error creating station comparison chart:', error);
    }
}

function createCorrelationChart() {
    const ctx = document.getElementById('correlationChart');
    if (!ctx) {
        console.error('Correlation chart canvas not found');
        return;
    }

    try {
        new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Temperature vs Pressure',
                    data: [
                        {x: 1010, y: 8.4}, {x: 1012, y: 12.1}, {x: 1014, y: 15.8},
                        {x: 1016, y: 18.2}, {x: 1018, y: 20.5}, {x: 1020, y: 22.1}
                    ],
                    backgroundColor: 'rgba(37, 99, 235, 0.6)',
                    borderColor: '#2563eb'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Temperature vs Atmospheric Pressure Correlation',
                        font: { size: 16, weight: 'bold' }
                    }
                },
                scales: {
                    x: {
                        title: { display: true, text: 'Pressure (hPa)' }
                    },
                    y: {
                        title: { display: true, text: 'Temperature (°C)' }
                    }
                }
            }
        });
        console.log('Correlation chart created successfully');
    } catch (error) {
        console.error('Error creating correlation chart:', error);
    }
}

function createSeasonalChart() {
    const ctx = document.getElementById('seasonalChart');
    if (!ctx) {
        console.error('Seasonal chart canvas not found');
        return;
    }

    try {
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Temperature', 'Precipitation', 'Wind Speed', 'Pressure', 'Humidity'],
                datasets: [{
                    label: 'Summer',
                    data: [85, 45, 60, 40, 55],
                    borderColor: '#ef4444',
                    backgroundColor: 'rgba(239, 68, 68, 0.2)',
                    borderWidth: 2
                }, {
                    label: 'Winter',
                    data: [25, 75, 80, 85, 80],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderWidth: 2
                }, {
                    label: 'Spring',
                    data: [55, 65, 75, 65, 70],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderWidth: 2
                }, {
                    label: 'Autumn',
                    data: [60, 55, 65, 70, 65],
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Seasonal Weather Characteristics',
                        font: { size: 16, weight: 'bold' }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
        console.log('Seasonal chart created successfully');
    } catch (error) {
        console.error('Error creating seasonal chart:', error);
    }
}

function showChartError() {
    console.log('Showing chart error messages...');
    
    const chartContainers = ['temperatureChart', 'precipitationChart', 'stationComparisonChart', 'correlationChart', 'seasonalChart'];
    
    chartContainers.forEach(chartId => {
        const canvas = document.getElementById(chartId);
        if (canvas) {
            const container = canvas.parentElement;
            if (container) {
                container.innerHTML = `
                    <div style="padding: 40px; text-align: center; background: #f8f9fa; border: 1px solid #dee2e6; border-radius: 8px;">
                        <i class="fas fa-exclamation-triangle" style="font-size: 48px; color: #ffc107; margin-bottom: 20px;"></i>
                        <h4 style="color: #495057; margin-bottom: 10px;">Chart Loading Error</h4>
                        <p style="color: #6c757d; margin-bottom: 0;">Unable to load Chart.js library. Please check your internet connection and refresh the page.</p>
                    </div>
                `;
            }
        }
    });
}

function initializeInteractiveFeatures() {
    console.log('Initializing interactive features...');

    // Add click-to-expand functionality for insight cards
    document.querySelectorAll('.insight-card').forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });

    // Add navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        }
    });

    // Add section visibility animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}
