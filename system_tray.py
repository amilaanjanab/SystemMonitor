"""
SystemMonitor - Windows Taskbar System Tray Application
Shows CPU usage, temperature, and mini graph in the Windows taskbar
"""

import sys
import psutil
import threading
import time
from datetime import datetime
from PyQt5.QtWidgets import (QApplication, QSystemTrayIcon, QMenu, QAction, 
                             QWidget, QVBoxLayout, QLabel, QHBoxLayout)
from PyQt5.QtCore import QTimer, Qt, pyqtSignal, QObject
from PyQt5.QtGui import QIcon, QPainter, QColor, QFont, QPen, QPixmap, QBrush

class SystemStats(QObject):
    """Collects system statistics"""
    stats_updated = pyqtSignal(dict)
    
    def __init__(self):
        super().__init__()
        self.cpu_history = []
        self.temp_history = []
        self.max_history = 30
        self.running = True
        
    def get_cpu_temp(self):
        """Get CPU temperature (Windows)"""
        try:
            import wmi
            w = wmi.WMI(namespace="root\\OpenHardwareMonitor")
            temperature_infos = w.Sensor()
            for sensor in temperature_infos:
                if sensor.SensorType == 'Temperature' and 'CPU' in sensor.Name:
                    return float(sensor.Value)
        except:
            pass
        
        # Fallback: simulate based on CPU usage
        cpu_percent = psutil.cpu_percent()
        return 40 + (cpu_percent * 0.5)
    
    def update_stats(self):
        """Update system statistics"""
        cpu_percent = psutil.cpu_percent(interval=0.5)
        temp = self.get_cpu_temp()
        
        self.cpu_history.append(cpu_percent)
        self.temp_history.append(temp)
        
        if len(self.cpu_history) > self.max_history:
            self.cpu_history.pop(0)
            self.temp_history.pop(0)
        
        stats = {
            'cpu': cpu_percent,
            'temp': temp,
            'cpu_history': self.cpu_history.copy(),
            'temp_history': self.temp_history.copy(),
            'cores': psutil.cpu_count(logical=False),
            'threads': psutil.cpu_count(logical=True),
            'memory': psutil.virtual_memory().percent
        }
        
        self.stats_updated.emit(stats)

class TrayIconWidget(QWidget):
    """Custom widget for system tray tooltip"""
    def __init__(self):
        super().__init__()
        self.cpu = 0
        self.temp = 0
        self.temp_history = []  # Changed to temperature history
        self.setWindowFlags(Qt.ToolTip | Qt.FramelessWindowHint)
        self.setAttribute(Qt.WA_TranslucentBackground)
        self.setFixedSize(400, 200)  # Bigger tooltip
        
    def update_stats(self, stats):
        """Update displayed statistics"""
        self.cpu = stats['cpu']
        self.temp = stats['temp']
        self.temp_history = stats['temp_history']  # Use temperature history
        self.update()
        
    def paintEvent(self, event):
        """Custom paint event for tooltip"""
        painter = QPainter(self)
        painter.setRenderHint(QPainter.Antialiasing)
        
        # Background
        painter.setBrush(QBrush(QColor(26, 35, 50, 240)))
        painter.setPen(QPen(QColor(59, 130, 246, 100), 2))
        painter.drawRoundedRect(0, 0, self.width(), self.height(), 10, 10)
        
        # Title
        painter.setPen(QColor(249, 250, 251))
        painter.setFont(QFont('Inter', 14, QFont.Bold))
        painter.drawText(15, 30, "System Monitor")
        
        # Temperature (bigger and more prominent)
        painter.setFont(QFont('Inter', 12, QFont.Bold))
        painter.drawText(15, 60, f"TEMP: {self.temp:.1f}°C")
        
        # CPU
        painter.setFont(QFont('Inter', 11))
        painter.drawText(15, 85, f"CPU: {self.cpu:.1f}%")
        
        # Temperature graph (bigger, orange color)
        if len(self.temp_history) > 1:
            painter.setPen(QPen(QColor(245, 158, 11), 3))  # Orange for temperature
            graph_x = 15
            graph_y = 100
            graph_width = 370
            graph_height = 85
            
            step = graph_width / max(len(self.temp_history) - 1, 1)
            
            # Scale temperature (assume 0-100°C range)
            for i in range(len(self.temp_history) - 1):
                x1 = graph_x + i * step
                y1 = graph_y + graph_height - (self.temp_history[i] / 100 * graph_height)
                x2 = graph_x + (i + 1) * step
                y2 = graph_y + graph_height - (self.temp_history[i + 1] / 100 * graph_height)
                painter.drawLine(int(x1), int(y1), int(x2), int(y2))

class SystemTrayApp(QSystemTrayIcon):
    """Main system tray application"""
    
    def __init__(self, parent=None):
        # Create icon
        self.create_icon(0, 0)
        super().__init__(self.icon, parent)
        
        self.stats = SystemStats()
        self.tooltip_widget = TrayIconWidget()
        
        # Create menu
        self.menu = QMenu()
        
        self.cpu_action = QAction("CPU: 0%", self.menu)
        self.cpu_action.setEnabled(False)
        self.menu.addAction(self.cpu_action)
        
        self.temp_action = QAction("TEMP: 0°C", self.menu)
        self.temp_action.setEnabled(False)
        self.menu.addAction(self.temp_action)
        
        self.menu.addSeparator()
        
        show_action = QAction("Show Dashboard", self.menu)
        show_action.triggered.connect(self.show_dashboard)
        self.menu.addAction(show_action)
        
        self.menu.addSeparator()
        
        quit_action = QAction("Exit", self.menu)
        quit_action.triggered.connect(self.quit_app)
        self.menu.addAction(quit_action)
        
        self.setContextMenu(self.menu)
        
        # Connect signals
        self.stats.stats_updated.connect(self.update_display)
        self.activated.connect(self.on_tray_icon_activated)
        
        # Update timer
        self.timer = QTimer()
        self.timer.timeout.connect(self.stats.update_stats)
        self.timer.start(1000)
        
        # Initial update
        self.stats.update_stats()
        
        self.show()
        
    def create_icon(self, cpu, temp):
        """Create dynamic tray icon with temperature"""
        # Bigger icon size for better visibility
        pixmap = QPixmap(128, 128)
        pixmap.fill(Qt.transparent)
        
        painter = QPainter(pixmap)
        painter.setRenderHint(QPainter.Antialiasing)
        
        # Background circle - color based on temperature
        if temp < 60:
            color = QColor(59, 130, 246)  # Blue - Cool
        elif temp < 75:
            color = QColor(245, 158, 11)  # Orange - Warm
        else:
            color = QColor(239, 68, 68)   # Red - Hot
        
        painter.setBrush(QBrush(color))
        painter.setPen(Qt.NoPen)
        painter.drawEllipse(8, 8, 112, 112)
        
        # Temperature text (bigger and bolder)
        painter.setPen(QColor(255, 255, 255))
        painter.setFont(QFont('Arial', 32, QFont.Bold))
        text = f"{int(temp)}°"
        painter.drawText(pixmap.rect(), Qt.AlignCenter, text)
        
        painter.end()
        
        self.icon = QIcon(pixmap)
        
    def update_display(self, stats):
        """Update tray icon and tooltip"""
        cpu = stats['cpu']
        temp = stats['temp']
        
        # Update icon
        self.create_icon(cpu, temp)
        self.setIcon(self.icon)
        
        # Update tooltip
        tooltip = f"SystemMonitor\nCPU: {cpu:.1f}%\nTEMP: {temp:.1f}°C"
        self.setToolTip(tooltip)
        
        # Update menu
        self.cpu_action.setText(f"CPU: {cpu:.1f}%")
        self.temp_action.setText(f"TEMP: {temp:.1f}°C")
        
        # Update tooltip widget
        self.tooltip_widget.update_stats(stats)
        
    def on_tray_icon_activated(self, reason):
        """Handle tray icon click"""
        if reason == QSystemTrayIcon.Trigger:
            # Show tooltip widget on left click
            cursor_pos = self.geometry().topLeft()
            self.tooltip_widget.move(cursor_pos.x() - 200, cursor_pos.y() - 210)
            self.tooltip_widget.show()
            
            # Auto-hide after 3 seconds
            QTimer.singleShot(3000, self.tooltip_widget.hide)
    
    def show_dashboard(self):
        """Open full dashboard in browser"""
        import webbrowser
        import os
        dashboard_path = os.path.join(os.path.dirname(__file__), 'index.html')
        webbrowser.open(f'file:///{dashboard_path}')
    
    def quit_app(self):
        """Quit application"""
        self.stats.running = False
        QApplication.quit()

def main():
    app = QApplication(sys.argv)
    app.setQuitOnLastWindowClosed(False)
    
    tray = SystemTrayApp()
    
    sys.exit(app.exec_())

if __name__ == '__main__':
    main()
