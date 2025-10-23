# Elpriser Sverige - Swedish Electricity Price Viewer

A mobile-first web application for viewing current and upcoming electricity prices in Sweden with 15-minute intervals. Built with pure HTML, CSS, and JavaScript - no build steps required. Perfect for GitHub Pages deployment.

## Features

### 🎯 Core Features
- **Real-time Electricity Prices**: Fetches current and upcoming quarterly prices from the Elpriset API
- **Area Selection**: Switch between Sweden's four electricity price areas (SE1, SE2, SE3, SE4)
- **Quarterly Price Scroller**: Horizontally scrolling cards showing prices for each 15-minute interval with color-coded visual indicators
- **Interactive Price Chart**: Smooth line chart visualizing the daily price trend (96 data points per day) with hover tooltips
- **Summary Statistics**: Display of lowest (Lägsta), average (Medel), and highest (Högsta) prices
- **Loading & Error States**: User-friendly feedback with loading spinner and error messages
- **Mobile-First Design**: Fully responsive layout optimized for mobile, tablet, and desktop

### 🎨 Visual Design
- **Color-Coded Price Cards**: 
  - Green: Very low price
  - Yellow: High price
  - Red: Very high price
  - Gray: Average price
- **Current Time Period Highlighting**: The current 15-minute time period card is automatically highlighted and scrolled into view
- **Modern UI**: Clean, intuitive interface with smooth animations and transitions

## Technical Stack

- **HTML5**: Semantic markup structure
- **CSS3**: Mobile-first responsive design with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Vanilla JavaScript with no dependencies
- **Chart.js**: CDN-hosted library for interactive price visualization
- **Elpriset API**: Free, open API for Swedish electricity prices

## File Structure

```
.
├── index.html      # Main HTML structure
├── styles.css      # Complete styling (mobile-first)
├── app.js          # Application logic and API integration
└── README.md       # This file
```

## Getting Started

### Local Development
1. Clone or download this repository
2. Open `index.html` in your web browser
3. The app will automatically load today's electricity prices for Stockholm (SE3)

### GitHub Pages Deployment
1. Push all files to your GitHub repository
2. Enable GitHub Pages in repository settings
3. Select the branch containing your files
4. Your app will be live at `https://yourusername.github.io/repository-name`

## How to Use

1. **Select Area**: Use the dropdown menu in the header to switch between price areas:
   - SE1: Luleå / Northern Sweden
   - SE2: Sundsvall / Northern Central Sweden
   - SE3: Stockholm / Southern Central Sweden
   - SE4: Malmö / Southern Sweden

2. **View Quarterly Prices**: Scroll through the price cards to see prices for each 15-minute interval

3. **Analyze Trends**: Check the interactive chart to visualize price patterns throughout the day

4. **Compare Statistics**: Review the summary cards for daily min, average, and max prices

## API Information

The application uses the free Elpriset API:
- **Endpoint**: `https://www.elprisetjustnu.se/api/v1/prices/[YEAR]/[MONTH]-[DAY]_[AREA].json`
- **Data Format**: JSON with quarterly price data (15-minute intervals) in SEK per kWh
- **No Authentication**: Completely open and free to use
- **Attribution**: Please credit "Elpriser tillhandahålls av Elpriset just nu.se"

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Features Implemented

✅ Main header with title and subtitle
✅ Area selector dropdown for all four price regions
✅ Quarterly price scroller with color-coded cards (15-minute intervals)
✅ Current time period auto-highlighting and scrolling
✅ Interactive line chart with hover tooltips
✅ Summary statistics (min, average, max)
✅ Loading spinner during data fetch
✅ Error handling with user-friendly messages
✅ Mobile-first responsive design
✅ Smooth animations and transitions
✅ Attribution to data source
✅ No build steps - pure HTML/CSS/JS
✅ GitHub Pages compatible

## Performance

- **Zero Dependencies**: No npm packages or build tools required
- **Fast Loading**: Lightweight CSS and JavaScript
- **Efficient API Calls**: Single API request per area change
- **Smooth Animations**: Hardware-accelerated CSS transitions
- **Responsive Images**: Optimized for all screen sizes
- **Quarterly Pricing**: Supports 15-minute price intervals (96 prices per day as of October 1, 2025)

## Notes

- Prices are displayed in öre (1/100 of a Swedish Krona)
- Data is fetched from the Elpriset API which updates daily
- Tomorrow's prices are typically available after 13:00 (1 PM)
- The app automatically centers on the current time period when loading
- All prices are without VAT, fees, and taxes
- As of October 1, 2025, Sweden uses quarterly pricing (every 15 minutes) instead of hourly pricing
- Each day contains 96 price data points (4 per hour × 24 hours)

## License

This project is open source and free to use. Please credit Elpriset just nu.se as the data source.

## Support

For issues with the API or data, visit: https://www.elprisetjustnu.se

---

**Created with ❤️ for Swedish electricity price transparency**