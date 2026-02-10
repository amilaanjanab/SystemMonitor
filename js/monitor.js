/**
 * System Monitor
 * Handles system metrics collection and simulation
 */

class SystemMonitor extends EventEmitter {
    constructor() {
        super();

        this.metrics = {
            cpu: {
                current: 0,
                previous: 0,
                min: 0,
                max: 0,
                avg: 0,
                history: [],
                cores: navigator.hardwareConcurrency || 4,
                threads: navigator.hardwareConcurrency || 4,
                frequency: '0.00 GHz'
            },
            temp: {
                current: 0,
                previous: 0,
                min: 0,
                max: 0,
                avg: 0,
                history: []
            },
            memory: {
                total: 0,
                used: 0,
                free: 0,
                percentage: 0
            }
        };

        this.isRunning = false;
        this.updateInterval = null;
        this.historyLimit = 100;

        this.simulationParams = {
            cpuBase: 30,
            cpuVariance: 20,
            cpuSpike: 0.1,
            tempBase: 45,
            tempVariance: 15,
            tempInertia: 0.7
        };

        this.initialize();
    }

    initialize() {
        this.detectSystemInfo();
        this.initializeMetrics();
    }

    detectSystemInfo() {
        if (navigator.hardwareConcurrency) {
            this.metrics.cpu.cores = navigator.hardwareConcurrency;
            this.metrics.cpu.threads = navigator.hardwareConcurrency;
        }

        if (navigator.deviceMemory) {
            this.metrics.memory.total = navigator.deviceMemory * 1024 * 1024 * 1024;
        }

        this.metrics.cpu.frequency = this.estimateFrequency();
    }

    estimateFrequency() {
        const frequencies = ['2.40 GHz', '2.60 GHz', '2.80 GHz', '3.00 GHz', '3.20 GHz', '3.40 GHz'];
        return frequencies[Math.floor(Math.random() * frequencies.length)];
    }

    initializeMetrics() {
        this.metrics.cpu.current = Utils.random(20, 40);
        this.metrics.cpu.previous = this.metrics.cpu.current;
        this.metrics.cpu.min = this.metrics.cpu.current;
        this.metrics.cpu.max = this.metrics.cpu.current;

        this.metrics.temp.current = Utils.random(40, 50);
        this.metrics.temp.previous = this.metrics.temp.current;
        this.metrics.temp.min = this.metrics.temp.current;
        this.metrics.temp.max = this.metrics.temp.current;
    }

    simulateCPUUsage() {
        const { cpuBase, cpuVariance, cpuSpike } = this.simulationParams;

        let newCPU;
        if (Math.random() < cpuSpike) {
            newCPU = Utils.random(70, 95);
        } else {
            const target = cpuBase + Utils.random(-cpuVariance, cpuVariance);
            newCPU = Utils.lerp(this.metrics.cpu.current, target, 0.3);
        }

        newCPU = Utils.clamp(newCPU, 0, 100);

        this.metrics.cpu.previous = this.metrics.cpu.current;
        this.metrics.cpu.current = newCPU;

        this.metrics.cpu.history.push(newCPU);
        if (this.metrics.cpu.history.length > this.historyLimit) {
            this.metrics.cpu.history.shift();
        }

        this.updateCPUStats();
    }

    simulateTemperature() {
        const { tempBase, tempVariance, tempInertia } = this.simulationParams;

        const cpuInfluence = this.metrics.cpu.current * 0.3;
        const targetTemp = tempBase + cpuInfluence + Utils.random(-tempVariance, tempVariance);

        const newTemp = Utils.lerp(this.metrics.temp.current, targetTemp, 1 - tempInertia);
        const clampedTemp = Utils.clamp(newTemp, 25, 95);

        this.metrics.temp.previous = this.metrics.temp.current;
        this.metrics.temp.current = clampedTemp;

        this.metrics.temp.history.push(clampedTemp);
        if (this.metrics.temp.history.length > this.historyLimit) {
            this.metrics.temp.history.shift();
        }

        this.updateTempStats();
    }

    updateCPUStats() {
        const history = this.metrics.cpu.history;
        if (history.length === 0) return;

        this.metrics.cpu.min = Math.min(...history);
        this.metrics.cpu.max = Math.max(...history);
        this.metrics.cpu.avg = Utils.average(history);
    }

    updateTempStats() {
        const history = this.metrics.temp.history;
        if (history.length === 0) return;

        this.metrics.temp.min = Math.min(...history);
        this.metrics.temp.max = Math.max(...history);
        this.metrics.temp.avg = Utils.average(history);
    }

    getCPUTrend() {
        const diff = this.metrics.cpu.current - this.metrics.cpu.previous;
        if (Math.abs(diff) < 1) return { direction: 'stable', value: 0 };
        return {
            direction: diff > 0 ? 'up' : 'down',
            value: Math.abs(diff)
        };
    }

    getTempTrend() {
        const diff = this.metrics.temp.current - this.metrics.temp.previous;
        if (Math.abs(diff) < 0.5) return { direction: 'stable', value: 0 };
        return {
            direction: diff > 0 ? 'up' : 'down',
            value: Math.abs(diff)
        };
    }

    getCPUStatus() {
        return Utils.getStatus(this.metrics.cpu.current, 70, 85);
    }

    getTempStatus() {
        return Utils.getStatus(this.metrics.temp.current, 70, 85);
    }

    update() {
        this.simulateCPUUsage();
        this.simulateTemperature();

        this.emit('update', {
            cpu: this.metrics.cpu,
            temp: this.metrics.temp,
            memory: this.metrics.memory
        });
    }

    start(interval = 1000) {
        if (this.isRunning) return;

        this.isRunning = true;
        this.updateInterval = setInterval(() => this.update(), interval);

        this.update();

        this.emit('start');
    }

    stop() {
        if (!this.isRunning) return;

        this.isRunning = false;
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }

        this.emit('stop');
    }

    reset() {
        this.stop();
        this.initializeMetrics();
        this.emit('reset');
    }

    getMetrics() {
        return {
            cpu: { ...this.metrics.cpu },
            temp: { ...this.metrics.temp },
            memory: { ...this.metrics.memory }
        };
    }

    setSimulationParams(params) {
        this.simulationParams = { ...this.simulationParams, ...params };
    }
}
