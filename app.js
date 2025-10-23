// Configuration
const API_BASE_URL = 'https://www.elprisetjustnu.se/api/v1/prices';
const AREAS = ['SE1', 'SE2', 'SE3', 'SE4'];

// DOM Elements
const areaSelect = document.getElementById('areaSelect');
const darkModeToggle = document.getElementById('darkModeToggle');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const mainContent = document.getElementById('mainContent');
const priceScroller = document.getElementById('priceScroller');
const minPriceEl = document.getElementById('minPrice');
const avgPriceEl = document.getElementById('avgPrice');
const maxPriceEl = document.getElementById('maxPrice');

let priceChart = null;
let currentPrices = [];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Initialize dark mode from localStorage
    initializeDarkMode();
    
    areaSelect.addEventListener('change', (e) => {
        loadPrices(e.target.value);
    });
    
    darkModeToggle.addEventListener('click', toggleDarkMode);
    
    // Load initial prices
    loadPrices('SE3');
});

/**
 * Initialize dark mode from localStorage
 */
function initializeDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        darkModeToggle.textContent = '🌙';
    }
}

/**
 * Toggle dark mode
 */
function toggleDarkMode() {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
}

/**
 * Format date to API format (YYYY-MM-DD)
 */
function formatDateForAPI(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}/${month}-${day}`;
}

/**
 * Get price category based on price value
 */
function getPriceCategory(price, min, max, avg) {
    const range = max - min;
    const lowThreshold = min + (range * 0.33);
    const highThreshold = min + (range * 0.66);

    if (price <= lowThreshold) {
        return 'low';
    } else if (price <= highThreshold) {
        return 'medium';
    } else if (price <= avg * 1.2) {
        return 'high';
    } else {
        return 'very-high';
    }
}

/**
 * Load prices from API
 */
async function loadPrices(area) {
    try {
        showLoading(true);
        hideError();

        const today = new Date();
        const dateStr = formatDateForAPI(today);
        const url = `${API_BASE_URL}/${dateStr}_${area}.json`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        if (!data || data.length === 0) {
            throw new Error('Ingen data tillgänglig för denna dag');
        }

        currentPrices = data;
        renderPrices(data);
        updateChart(data);
        updateSummary(data);

        showLoading(false);
        showMainContent(true);

    } catch (error) {
        console.error('Error loading prices:', error);
        showError(error.message || 'Kunde inte hämta elpriser. Försök igen senare.');
        showLoading(false);
    }
}

/**
 * Render price cards in the scroller
 */
function renderPrices(prices) {
    priceScroller.innerHTML = '';

    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    // Find the closest 15-minute interval to current time
    const roundedMinute = Math.floor(currentMinute / 15) * 15;
    let closestCardIndex = -1;

    prices.forEach((priceData, index) => {
        const startTime = new Date(priceData.time_start);
        const hour = startTime.getHours();
        const minute = startTime.getMinutes();
        const price = Math.round(priceData.SEK_per_kWh * 100); // Convert to öre

        const card = document.createElement('div');
        card.className = 'price-card';

        // Determine if this is the closest time period to current time
        const isClosestPeriod = hour === currentHour && minute === roundedMinute;
        if (isClosestPeriod) {
            card.classList.add('current');
            closestCardIndex = index;
        }

        // Get price category
        const min = Math.min(...prices.map(p => p.SEK_per_kWh));
        const max = Math.max(...prices.map(p => p.SEK_per_kWh));
        const avg = prices.reduce((sum, p) => sum + p.SEK_per_kWh, 0) / prices.length;
        const category = getPriceCategory(priceData.SEK_per_kWh, min, max, avg);
        card.classList.add(category);

        card.innerHTML = `
            <div class="price-card-time">${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}</div>
            <div class="price-card-value">${price}</div>
            <div class="price-card-unit">öre</div>
        `;

        priceScroller.appendChild(card);
    });

    // Scroll to closest time period after all cards are rendered
    if (closestCardIndex >= 0) {
        setTimeout(() => {
            const cards = priceScroller.querySelectorAll('.price-card');
            if (cards[closestCardIndex]) {
                cards[closestCardIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
        }, 100);
    }
}

/**
 * Update the price chart
 */
function updateChart(prices) {
    const ctx = document.getElementById('priceChart').getContext('2d');

    const labels = prices.map(p => {
        const date = new Date(p.time_start);
        const hour = String(date.getHours()).padStart(2, '0');
        const minute = String(date.getMinutes()).padStart(2, '0');
        return hour + ':' + minute;
    });

    const data = prices.map(p => Math.round(p.SEK_per_kWh * 100));

    // Destroy existing chart if it exists
    if (priceChart) {
        priceChart.destroy();
    }

    priceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Pris (öre/kWh)',
                data: data,
                borderColor: '#1e88e5',
                backgroundColor: 'rgba(30, 136, 229, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: '#1e88e5',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointHoverRadius: 7,
                pointHoverBackgroundColor: '#1565c0',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        color: '#212121',
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function (context) {
                            return context.parsed.y + ' öre/kWh';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function (value) {
                            return value + ' öre';
                        },
                        font: {
                            size: 11
                        },
                        color: '#757575'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 11
                        },
                        color: '#757575'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

/**
 * Update summary statistics
 */
function updateSummary(prices) {
    const pricesInOre = prices.map(p => Math.round(p.SEK_per_kWh * 100));

    const min = Math.min(...pricesInOre);
    const max = Math.max(...pricesInOre);
    const avg = Math.round(pricesInOre.reduce((a, b) => a + b, 0) / pricesInOre.length);

    minPriceEl.textContent = min;
    maxPriceEl.textContent = max;
    avgPriceEl.textContent = avg;
}

/**
 * Show/hide loading spinner
 */
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.remove('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
}

/**
 * Show/hide error message
 */
function showError(message) {
    errorText.textContent = message;
    errorMessage.classList.remove('hidden');
    mainContent.classList.add('hidden');
}

/**
 * Hide error message
 */
function hideError() {
    errorMessage.classList.add('hidden');
}

/**
 * Show/hide main content
 */
function showMainContent(show) {
    if (show) {
        mainContent.classList.remove('hidden');
    } else {
        mainContent.classList.add('hidden');
    }
}