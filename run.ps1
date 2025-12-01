Write-Host "Setting up PythonLingo..." -ForegroundColor Green

# Check for Python
if (-not (Get-Command python -ErrorAction SilentlyContinue)) {
    Write-Error "Python is not installed. Please install Python first."
    exit 1
}

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
pip install -r requirements.txt

# Start Server
Write-Host "Starting Server..." -ForegroundColor Green
Start-Process "http://127.0.0.1:8000"
python main.py
