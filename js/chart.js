/**
 * Chart Manager
 * Handles all chart rendering and updates
 */

class ChartManager {
    constructor(canvasId, options = {}) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.error(`Canvas with id "${canvasId}" not found`);
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        this.data = {
            cpu: [],
            temp: []
        };

        this.options = {
            maxDataPoints: options.maxDataPoints || 60,
            showCPU: options.showCPU !== undefined ? options.showCPU : true,
            showTemp: options.showTemp !== undefined ? options.showTemp : true,
            cpuColor: options.cpuColor || '#3b82f6',
            tempColor: options.tempColor || '#f59e0b',
            gridColor: options.gridColor || 'rgba(255, 255, 255, 0.1)',
            textColor: options.textColor || '#9ca3af',
            backgroundColor: options.backgroundColor || 'transparent',
            lineWidth: options.lineWidth || 2,
            pointRadius: options.pointRadius || 0,
            tension: options.tension || 0.4,
            fillAlpha: options.fillAlpha || 0.1
        };

        this.setupCanvas();
    }

    setupCanvas() {
        const dpr = window.devicePixelRatio || 1;
        const rect = this.canvas.getBoundingClientRect();

        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;

        this.ctx.scale(dpr, dpr);

        this.width = rect.width;
        this.height = rect.height;
    }

    addDataPoint(cpu, temp) {
        this.data.cpu.push(cpu);
        this.data.temp.push(temp);

        if (this.data.cpu.length > this.options.maxDataPoints) {
            this.data.cpu.shift();
            this.data.temp.shift();
        }
    }

    clear() {
        this.ctx.clearRect(0, 0, this.width, this.height);
    }

    drawGrid() {
        this.ctx.strokeStyle = this.options.gridColor;
        this.ctx.lineWidth = 1;

        const gridLines = 5;
        const stepY = this.height / gridLines;

        for (let i = 0; i <= gridLines; i++) {
            const y = i * stepY;

            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();

            const value = 100 - (i * (100 / gridLines));
            this.ctx.fillStyle = this.options.textColor;
            this.ctx.font = '10px Inter';
            this.ctx.fillText(`${Math.round(value)}%`, 5, y - 5);
        }
    }

    drawLine(data, color, fill = false) {
        if (data.length < 2) return;

        const stepX = this.width / (this.options.maxDataPoints - 1);
        const points = [];

        for (let i = 0; i < data.length; i++) {
            const x = i * stepX;
            const y = this.height - (data[i] / 100) * this.height;
            points.push({ x, y });
        }

        this.ctx.beginPath();
        this.ctx.moveTo(points[0].x, points[0].y);

        for (let i = 1; i < points.length; i++) {
            const prev = points[i - 1];
            const curr = points[i];

            const cpx = prev.x + (curr.x - prev.x) * this.options.tension;
            const cpy = prev.y;
            const cpx2 = curr.x - (curr.x - prev.x) * this.options.tension;
            const cpy2 = curr.y;

            this.ctx.bezierCurveTo(cpx, cpy, cpx2, cpy2, curr.x, curr.y);
        }

        if (fill) {
            this.ctx.lineTo(points[points.length - 1].x, this.height);
            this.ctx.lineTo(points[0].x, this.height);
            this.ctx.closePath();

            const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
            gradient.addColorStop(0, color + Math.floor(this.options.fillAlpha * 255).toString(16).padStart(2, '0'));
            gradient.addColorStop(1, color + '00');

            this.ctx.fillStyle = gradient;
            this.ctx.fill();
        }

        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = this.options.lineWidth;
        this.ctx.stroke();

        if (this.options.pointRadius > 0 && points.length > 0) {
            const lastPoint = points[points.length - 1];
            this.ctx.beginPath();
            this.ctx.arc(lastPoint.x, lastPoint.y, this.options.pointRadius, 0, Math.PI * 2);
            this.ctx.fillStyle = color;
            this.ctx.fill();
        }
    }

    render() {
        this.clear();

        if (this.options.backgroundColor !== 'transparent') {
            this.ctx.fillStyle = this.options.backgroundColor;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }

        this.drawGrid();

        if (this.options.showTemp && this.data.temp.length > 0) {
            this.drawLine(this.data.temp, this.options.tempColor, true);
        }

        if (this.options.showCPU && this.data.cpu.length > 0) {
            this.drawLine(this.data.cpu, this.options.cpuColor, true);
        }
    }

    setVisibility(showCPU, showTemp) {
        this.options.showCPU = showCPU;
        this.options.showTemp = showTemp;
        this.render();
    }

    resize() {
        this.setupCanvas();
        this.render();
    }
}

/**
 * Mini Chart for Taskbar
 */
class MiniChart {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext('2d');
        this.data = [];
        this.maxDataPoints = 30;

        this.setupCanvas();
    }

    setupCanvas() {
        const dpr = window.devicePixelRatio || 1;
        this.canvas.width = this.canvas.width * dpr;
        this.canvas.height = this.canvas.height * dpr;
        this.ctx.scale(dpr, dpr);

        this.width = this.canvas.width / dpr;
        this.height = this.canvas.height / dpr;
    }

    addDataPoint(value) {
        this.data.push(value);
        if (this.data.length > this.maxDataPoints) {
            this.data.shift();
        }
    }

    render() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        if (this.data.length < 2) return;

        const stepX = this.width / (this.maxDataPoints - 1);

        this.ctx.beginPath();
        this.ctx.moveTo(0, this.height - (this.data[0] / 100) * this.height);

        for (let i = 1; i < this.data.length; i++) {
            const x = i * stepX;
            const y = this.height - (this.data[i] / 100) * this.height;
            this.ctx.lineTo(x, y);
        }

        this.ctx.strokeStyle = '#3b82f6';
        this.ctx.lineWidth = 1.5;
        this.ctx.stroke();
    }
}
