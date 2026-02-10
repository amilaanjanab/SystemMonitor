/**
 * Main Application
 * Orchestrates all components and handles UI updates
 */

class App {
    constructor() {
        this.monitor = new SystemMonitor();
        this.mainChart = null;
        this.miniChart = null;

        this.elements = {
            taskbarCPU: document.getElementById('taskbar-cpu'),
            taskbarTemp: document.getElementById('taskbar-temp'),
            currentTime: document.getElementById('current-time'),

            cpuPercentage: document.getElementById('cpu-percentage'),
            cpuProgress: document.getElementById('cpu-progress'),
            cpuStatus: document.getElementById('cpu-status'),
            cpuTrend: document.getElementById('cpu-trend'),
            cpuCores: document.getElementById('cpu-cores'),
            cpuThreads: document.getElementById('cpu-threads'),
            cpuFrequency: document.getElementById('cpu-frequency'),

            tempValue: document.getElementById('temp-value'),
            tempStatus: document.getElementById('temp-status'),
            tempTrend: document.getElementById('temp-trend'),
            tempGaugeFill: document.getElementById('temp-gauge-fill'),
            tempGaugeValue: document.getElementById('temp-gauge-value'),
            tempMin: document.getElementById('temp-min'),
            tempAvg: document.getElementById('temp-avg'),
            tempMax: document.getElementById('temp-max')
        };

        this.initialize();
    }

    initialize() {
        this.initializeCharts();
        this.setupEventListeners();
        this.updateSystemInfo();
        this.startClock();

        this.monitor.on('update', (metrics) => this.handleMetricsUpdate(metrics));

        this.monitor.start(1000);

        console.log('System Monitor initialized successfully');
    }

    initializeCharts() {
        this.mainChart = new ChartManager('performance-graph', {
            maxDataPoints: 60,
            showCPU: true,
            showTemp: true,
            lineWidth: 2.5,
            tension: 0.4
        });

        this.miniChart = new MiniChart('taskbar-graph');

        window.addEventListener('resize', Utils.debounce(() => {
            this.mainChart?.resize();
        }, 250));
    }

    setupEventListeners() {
        const controlButtons = document.querySelectorAll('.control-btn');
        controlButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleGraphControl(e));
        });
    }

    handleGraphControl(event) {
        const btn = event.target;
        const metric = btn.dataset.metric;

        document.querySelectorAll('.control-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        switch (metric) {
            case 'cpu':
                this.mainChart.setVisibility(true, false);
                break;
            case 'temp':
                this.mainChart.setVisibility(false, true);
                break;
            case 'both':
                this.mainChart.setVisibility(true, true);
                break;
        }
    }

    updateSystemInfo() {
        const metrics = this.monitor.getMetrics();

        if (this.elements.cpuCores) {
            this.elements.cpuCores.textContent = metrics.cpu.cores;
        }
        if (this.elements.cpuThreads) {
            this.elements.cpuThreads.textContent = metrics.cpu.threads;
        }
        if (this.elements.cpuFrequency) {
            this.elements.cpuFrequency.textContent = metrics.cpu.frequency;
        }
    }

    handleMetricsUpdate(metrics) {
        this.updateCPUMetrics(metrics.cpu);
        this.updateTempMetrics(metrics.temp);
        this.updateCharts(metrics);
    }

    updateCPUMetrics(cpu) {
        const cpuValue = Utils.formatNumber(cpu.current, 1);
        const cpuPercent = `${cpuValue}%`;

        Utils.updateTextAnimated(this.elements.taskbarCPU, cpuPercent);
        Utils.updateTextAnimated(this.elements.cpuPercentage, cpuPercent);

        if (this.elements.cpuProgress) {
            this.elements.cpuProgress.style.width = `${cpu.current}%`;
        }

        const cpuStatus = this.monitor.getCPUStatus();
        if (this.elements.cpuStatus) {
            this.elements.cpuStatus.textContent = Utils.getStatusText(cpuStatus);
            this.elements.cpuStatus.className = `card-badge ${cpuStatus}`;
        }

        const cpuTrend = this.monitor.getCPUTrend();
        this.updateTrendIndicator(this.elements.cpuTrend, cpuTrend);
    }

    updateTempMetrics(temp) {
        const tempValue = Utils.formatNumber(temp.current, 1);
        const tempText = `${tempValue}°C`;

        Utils.updateTextAnimated(this.elements.taskbarTemp, tempText);
        Utils.updateTextAnimated(this.elements.tempValue, tempText);
        Utils.updateTextAnimated(this.elements.tempGaugeValue, `${Math.round(temp.current)}°`);

        const tempStatus = this.monitor.getTempStatus();
        if (this.elements.tempStatus) {
            this.elements.tempStatus.textContent = Utils.getStatusText(tempStatus);
            this.elements.tempStatus.className = `card-badge ${tempStatus}`;
        }

        this.updateTemperatureGauge(temp.current);

        const tempTrend = this.monitor.getTempTrend();
        this.updateTrendIndicator(this.elements.tempTrend, tempTrend);

        if (temp.history.length > 0) {
            if (this.elements.tempMin) {
                this.elements.tempMin.textContent = `${Utils.formatNumber(temp.min, 1)}°C`;
            }
            if (this.elements.tempAvg) {
                this.elements.tempAvg.textContent = `${Utils.formatNumber(temp.avg, 1)}°C`;
            }
            if (this.elements.tempMax) {
                this.elements.tempMax.textContent = `${Utils.formatNumber(temp.max, 1)}°C`;
            }
        }
    }

    updateTrendIndicator(element, trend) {
        if (!element) return;

        const arrow = element.querySelector('.trend-arrow');
        const value = element.querySelector('.trend-value');

        if (arrow) {
            arrow.className = 'trend-arrow';
            if (trend.direction === 'up') {
                arrow.textContent = '↗';
                arrow.classList.add('up');
            } else if (trend.direction === 'down') {
                arrow.textContent = '↘';
                arrow.classList.add('down');
            } else {
                arrow.textContent = '→';
            }
        }

        if (value) {
            value.textContent = `${Utils.formatNumber(trend.value, 1)}%`;
        }
    }

    updateTemperatureGauge(temperature) {
        if (!this.elements.tempGaugeFill) return;

        const minTemp = 25;
        const maxTemp = 95;
        const normalizedTemp = Utils.clamp((temperature - minTemp) / (maxTemp - minTemp), 0, 1);

        const startAngle = 180;
        const endAngle = 0;
        const angle = startAngle - (normalizedTemp * (startAngle - endAngle));

        const radius = 80;
        const centerX = 100;
        const centerY = 100;

        const startX = centerX - radius * Math.cos(startAngle * Math.PI / 180);
        const startY = centerY - radius * Math.sin(startAngle * Math.PI / 180);

        const endX = centerX - radius * Math.cos(angle * Math.PI / 180);
        const endY = centerY - radius * Math.sin(angle * Math.PI / 180);

        const largeArc = (startAngle - angle) > 180 ? 1 : 0;

        const pathData = `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY}`;
        this.elements.tempGaugeFill.setAttribute('d', pathData);

        const color = Utils.getGradientColor(temperature, minTemp, maxTemp);
        this.elements.tempGaugeFill.style.stroke = color;
    }

    updateCharts(metrics) {
        this.mainChart?.addDataPoint(metrics.cpu.current, metrics.temp.current);
        this.mainChart?.render();

        this.miniChart?.addDataPoint(metrics.cpu.current);
        this.miniChart?.render();
    }

    startClock() {
        const updateClock = () => {
            if (this.elements.currentTime) {
                this.elements.currentTime.textContent = Utils.formatTime();
            }
        };

        updateClock();
        setInterval(updateClock, 1000);
    }

    destroy() {
        this.monitor.stop();
        console.log('System Monitor destroyed');
    }
}

let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new App();
});

window.addEventListener('beforeunload', () => {
    app?.destroy();
});
