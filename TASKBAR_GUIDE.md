# 📌 How to Pin SystemMonitor to Your Taskbar

## ✅ Shortcut Created!

A **SystemMonitor** shortcut has been created on your Desktop.

---

## 🎯 Method 1: Pin from Desktop (Easiest)

1. **Go to your Desktop** (minimize all windows or press `Win + D`)
2. **Find the "SystemMonitor" shortcut**
3. **Right-click** on it
4. **Select "Pin to taskbar"**

✨ Done! SystemMonitor is now on your taskbar!

---

## 🎯 Method 2: Drag and Drop

1. **Go to your Desktop**
2. **Click and hold** the SystemMonitor shortcut
3. **Drag it** to your taskbar
4. **Release** when you see the "Pin to taskbar" tooltip

---

## 🎯 Method 3: Manual Shortcut Creation

If the automatic shortcut didn't work:

### Step 1: Create Shortcut
1. Right-click on your Desktop
2. Select **New → Shortcut**
3. Enter this location:
   ```
   d:\VS_Code\SystemMonitor\SystemMonitor.vbs
   ```
4. Click **Next**
5. Name it: **SystemMonitor**
6. Click **Finish**

### Step 2: Change Icon (Optional)
1. Right-click the new shortcut
2. Select **Properties**
3. Click **Change Icon**
4. Browse to: `C:\Windows\System32\perfmon.exe`
5. Select an icon you like
6. Click **OK** twice

### Step 3: Pin to Taskbar
1. Right-click the shortcut
2. Select **Pin to taskbar**

---

## 🚀 Using SystemMonitor from Taskbar

Once pinned:
- **Single click** the taskbar icon to open SystemMonitor
- It will open in your default browser
- The monitoring dashboard will start automatically

---

## 💡 Tips

### Keep It Always Visible
- Pin your browser to taskbar too
- SystemMonitor will open in a new tab

### Quick Access
- Press `Win + [Number]` where [Number] is the position on your taskbar
- Example: If SystemMonitor is 3rd icon, press `Win + 3`

### Multiple Monitors
- Drag the browser window to your preferred monitor
- The taskbar stats are visible at the top of the window

---

## 🔧 Troubleshooting

### Shortcut Not Working?
Run this file manually:
```
d:\VS_Code\SystemMonitor\CreateShortcut.vbs
```

### Want to Move the App?
If you move the SystemMonitor folder:
1. Delete the old shortcut
2. Run `CreateShortcut.vbs` again from the new location

### Browser Not Opening?
1. Right-click the shortcut → Properties
2. Change Target to:
   ```
   d:\VS_Code\SystemMonitor\index.html
   ```

---

## 📝 Files Created

- `SystemMonitor.vbs` - Silent launcher (no command window)
- `CreateShortcut.vbs` - Automatic shortcut creator
- Desktop shortcut - Ready to pin!

---

**Enjoy your System Monitor! 🎉**
