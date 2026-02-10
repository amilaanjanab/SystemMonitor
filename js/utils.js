/**
 * Utility Functions
 * Helper functions for formatting, calculations, and common operations
 */

const Utils = {
    /**
     * Format a number to a specified number of decimal places
     */
    formatNumber(num, decimals = 1) {
        return Number(num).toFixed(decimals);
    },

    /**
     * Format bytes to human-readable format
     */
    formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + ' ' + sizes[i];
    },

    /**
     * Format time to HH:MM:SS
     */
    formatTime(date = new Date()) {
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    },

    /**
     * Clamp a value between min and max
     */
    clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    },

    /**
     * Linear interpolation
     */
    lerp(start, end, t) {
        return start + (end - start) * t;
    },

    /**
     * Map a value from one range to another
     */
    mapRange(value, inMin, inMax, outMin, outMax) {
        return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
    },

    /**
     * Calculate average of an array
     */
    average(arr) {
        if (arr.length === 0) return 0;
        return arr.reduce((sum, val) => sum + val, 0) / arr.length;
    },

    /**
     * Get status based on value and thresholds
     */
    getStatus(value, warningThreshold, dangerThreshold) {
        if (value >= dangerThreshold) return 'danger';
        if (value >= warningThreshold) return 'warning';
        return 'normal';
    },

    /**
     * Get status text
     */
    getStatusText(status) {
        const statusMap = {
            normal: 'Normal',
            warning: 'Warning',
            danger: 'Critical'
        };
        return statusMap[status] || 'Unknown';
    },

    /**
     * Debounce function
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Throttle function
     */
    throttle(func, limit) {
        let inThrottle;
        return function executedFunction(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    /**
     * Generate random number between min and max
     */
    random(min, max) {
        return Math.random() * (max - min) + min;
    },

    /**
     * Smooth step function for animations
     */
    smoothStep(t) {
        return t * t * (3 - 2 * t);
    },

    /**
     * Update element text with animation
     */
    updateTextAnimated(element, newValue) {
        if (!element) return;
        
        const oldValue = element.textContent;
        if (oldValue === newValue) return;
        
        element.style.transition = 'opacity 0.15s ease-out';
        element.style.opacity = '0';
        
        setTimeout(() => {
            element.textContent = newValue;
            element.style.opacity = '1';
        }, 150);
    },

    /**
     * Add pulse animation to element
     */
    pulseElement(element) {
        if (!element) return;
        
        element.style.animation = 'none';
        setTimeout(() => {
            element.style.animation = 'pulse 0.3s ease-out';
        }, 10);
    },

    /**
     * Create gradient based on value
     */
    getGradientColor(value, min = 0, max = 100) {
        const normalized = this.clamp((value - min) / (max - min), 0, 1);
        
        if (normalized < 0.5) {
            const r = Math.floor(this.lerp(59, 245, normalized * 2));
            const g = Math.floor(this.lerp(130, 158, normalized * 2));
            const b = Math.floor(this.lerp(246, 11, normalized * 2));
            return `rgb(${r}, ${g}, ${b})`;
        } else {
            const r = Math.floor(this.lerp(245, 239, (normalized - 0.5) * 2));
            const g = Math.floor(this.lerp(158, 68, (normalized - 0.5) * 2));
            const b = Math.floor(this.lerp(11, 68, (normalized - 0.5) * 2));
            return `rgb(${r}, ${g}, ${b})`;
        }
    }
};

/**
 * Storage utility for persisting data
 */
const Storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },

    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Storage error:', e);
            return defaultValue;
        }
    },

    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    },

    clear() {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('Storage error:', e);
            return false;
        }
    }
};

/**
 * Event emitter for custom events
 */
class EventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, listener) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
    }

    off(event, listenerToRemove) {
        if (!this.events[event]) return;
        
        this.events[event] = this.events[event].filter(
            listener => listener !== listenerToRemove
        );
    }

    emit(event, ...args) {
        if (!this.events[event]) return;
        
        this.events[event].forEach(listener => {
            listener(...args);
        });
    }

    once(event, listener) {
        const onceWrapper = (...args) => {
            listener(...args);
            this.off(event, onceWrapper);
        };
        this.on(event, onceWrapper);
    }
}
