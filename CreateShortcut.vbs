Set objShell = CreateObject("WScript.Shell")
Set objFSO = CreateObject("Scripting.FileSystemObject")

' Get current directory
strCurrentDir = objFSO.GetParentFolderName(WScript.ScriptFullName)

' Create shortcut on Desktop
strDesktop = objShell.SpecialFolders("Desktop")
Set objShortcut = objShell.CreateShortcut(strDesktop & "\SystemMonitor.lnk")
objShortcut.TargetPath = strCurrentDir & "\SystemMonitor.vbs"
objShortcut.WorkingDirectory = strCurrentDir
objShortcut.Description = "System Performance Monitor"
objShortcut.IconLocation = "C:\Windows\System32\perfmon.exe,0"
objShortcut.Save

MsgBox "Shortcut created on Desktop!" & vbCrLf & vbCrLf & _
       "To pin to taskbar:" & vbCrLf & _
       "1. Go to your Desktop" & vbCrLf & _
       "2. Right-click 'SystemMonitor' shortcut" & vbCrLf & _
       "3. Select 'Pin to taskbar'" & vbCrLf & vbCrLf & _
       "Or simply drag it to your taskbar!", _
       vbInformation, "SystemMonitor Setup"
