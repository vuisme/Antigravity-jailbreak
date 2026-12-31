@echo off
chcp 65001>nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\menu.ps1"
if errorlevel 1 (
  echo.
  echo [!] Menu dieu khien thoat bat thuong (ma loi %ERRORLEVEL%), co the chay install.cmd / verify.cmd thay the.
  pause
)
