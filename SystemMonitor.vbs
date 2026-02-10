Set objShell = CreateObject("WScript.Shell")
strPath = objShell.CurrentDirectory
objShell.Run "cmd /c start """" """ & strPath & "\index.html""", 0, False
