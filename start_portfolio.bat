@echo off
echo Starting PM Portfolio Local Server...
start "" "http://localhost:3000/index.html"
python -m http.server 3000
pause
