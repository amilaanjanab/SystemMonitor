# SystemMonitor

A beautiful, real-time system performance monitoring dashboard with a sleek taskbar interface. Monitor CPU usage, temperature, and view performance graphs with a premium, modern design.

![SystemMonitor Dashboard](https://img.shields.io/badge/Status-Active-success)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🎯 Core Features
- **Real-time CPU Monitoring** - Track CPU usage with smooth animations and trend indicators
- **Temperature Tracking** - Monitor system temperature with a beautiful gauge visualization
- **Performance Graphs** - Interactive charts showing historical performance data
- **Taskbar Integration** - Compact taskbar showing key metrics at a glance
- **Responsive Design** - Works seamlessly on all screen sizes

### 🎨 Design Highlights
- **Modern Dark Theme** - Sleek, professional dark mode interface
- **Glassmorphism Effects** - Beautiful frosted glass effects with backdrop blur
- **Smooth Animations** - Fluid transitions and micro-interactions
- **Gradient Accents** - Vibrant gradient colors for visual appeal
- **Premium Typography** - Clean, modern Inter font family

### 📊 Metrics Displayed
- **CPU Usage** - Current, min, max, and average values
- **Temperature** - Real-time temperature with gauge visualization
- **System Info** - CPU cores, threads, and frequency
- **Trend Indicators** - Visual indicators showing metric trends
- **Performance Graph** - 60-second historical data visualization

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required!

### Installation

1. **Clone or Download** this repository
2. **Open** `index.html` in your web browser
3. **Enjoy** the real-time monitoring dashboard!

### Running Locally

Simply open the `index.html` file in your browser:

```bash
# Using Python's built-in server (if you prefer)
python -m http.server 8000

# Or using Node.js http-server
npx http-server -p 8000

# Then open http://localhost:8000 in your browser
```

## 📁 Project Structure

```
SystemMonitor/
├── index.html              # Main HTML file
├── styles/
│   └── main.css           # Complete styling with design system
├── js/
│   ├── app.js             # Main application orchestrator
│   ├── monitor.js         # System monitoring logic
│   ├── chart.js           # Chart rendering engine
│   └── utils.js           # Utility functions
├── README.md              # This file
└── package.json           # Project metadata
```

## 🎮 Usage

### Dashboard Controls

- **CPU/TEMP/BOTH Buttons** - Toggle between different graph views
- **Taskbar Stats** - Quick glance at current metrics
- **Real-time Updates** - Metrics update every second

### Understanding the Interface

#### Taskbar (Top)
- **Logo** - SystemMonitor branding
- **CPU Stat** - Current CPU usage percentage
- **TEMP Stat** - Current temperature in Celsius
- **Mini Graph** - Quick CPU usage visualization
- **Clock** - Current time display

#### Dashboard Cards

1. **CPU Usage Card**
   - Large percentage display
   - Trend indicator (up/down/stable)
   - Progress bar visualization
   - System information (cores, threads, frequency)
   - Status badge (Normal/Warning/Critical)

2. **Temperature Card**
   - Temperature in Celsius
   - Beautiful gauge visualization
   - Trend indicator
   - Min/Avg/Max statistics
   - Status badge

3. **Performance Graph Card**
   - 60-second historical data
   - Toggle between CPU, TEMP, or both
   - Smooth line charts with gradients
   - Grid lines for easy reading
   - Color-coded legend

## 🛠️ Customization

### Modifying Update Interval

Edit `js/app.js`:

```javascript
// Change from 1000ms (1 second) to your preferred interval
this.monitor.start(2000); // Updates every 2 seconds
```

### Adjusting Simulation Parameters

Edit `js/monitor.js`:

```javascript
this.simulationParams = {
    cpuBase: 30,        // Base CPU usage
    cpuVariance: 20,    // CPU variation range
    cpuSpike: 0.1,      // Probability of CPU spike
    tempBase: 45,       // Base temperature
    tempVariance: 15,   // Temperature variation
    tempInertia: 0.7    // Temperature change smoothness
};
```

### Changing Colors

Edit CSS variables in `styles/main.css`:

```css
:root {
    --color-accent-primary: #3b82f6;    /* Primary accent color */
    --color-accent-secondary: #8b5cf6;  /* Secondary accent */
    --gradient-cpu: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    --gradient-temp: linear-gradient(135deg, #f59e0b 0%, #ef4444 100%);
}
```

## 🔧 Technical Details

### Architecture

- **Event-Driven Design** - Uses custom EventEmitter for component communication
- **Modular Structure** - Separated concerns (UI, monitoring, charting, utilities)
- **Canvas-Based Charts** - High-performance rendering with HTML5 Canvas
- **Responsive Canvas** - Handles device pixel ratio for crisp displays
- **No External Dependencies** - Pure vanilla JavaScript, HTML, and CSS

### Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Performance

- **Lightweight** - No heavy frameworks or libraries
- **Efficient Rendering** - Optimized canvas drawing
- **Smooth Animations** - CSS transitions and transforms
- **Memory Efficient** - Limited history buffer (100 data points)

## 📝 Notes

### Simulation Mode

Currently, this application runs in **simulation mode**, generating realistic CPU and temperature data. This is perfect for:
- Demonstrating the interface
- Testing the UI/UX
- Development and debugging
- Portfolio showcases

### Real System Monitoring

To connect to real system metrics, you would need:
- A backend service (Node.js, Python, etc.)
- System monitoring libraries (e.g., `os-utils`, `systeminformation`)
- WebSocket or API for real-time data transfer

Example backend integration points are marked in the code with comments.

## 🎯 Future Enhancements

Potential features for future versions:
- [ ] Memory usage monitoring
- [ ] Disk I/O statistics
- [ ] Network traffic monitoring
- [ ] GPU usage tracking
- [ ] Historical data export
- [ ] Custom alerts and notifications
- [ ] Multiple theme options
- [ ] Settings panel
- [ ] Backend integration for real metrics

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

Built with ❤️ by a professional software engineer

## 🙏 Acknowledgments

- **Inter Font** - Beautiful typography from Google Fonts
- **Modern Web Standards** - HTML5, CSS3, ES6+
- **Design Inspiration** - Modern dashboard and monitoring tools

---

**Enjoy monitoring your system with style! 🚀**
