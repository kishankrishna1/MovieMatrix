$ErrorActionPreference = "Stop"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host " Starting Movie Recommender System Servers" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Start the Flask Backend in a new window/background
Write-Host "[1/3] Starting Flask backend server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-Command", "cd flask-server; .\venv_new\Scripts\python app.py" -WindowStyle Normal

# Wait for the backend to become healthy
Write-Host "[2/3] Waiting for backend server to be fully loaded and ready..." -ForegroundColor Yellow
$backendReady = $false
$maxRetries = 30
$retryCount = 0

while (-not $backendReady -and $retryCount -lt $maxRetries) {
    try {
        $response = Invoke-WebRequest -Uri "http://127.0.0.1:5000/api/health" -Method Get -UseBasicParsing -ErrorAction Stop
        if ($response.StatusCode -eq 200) {
            $backendReady = $true
            Write-Host "[SUCCESS] Backend server is up and running!" -ForegroundColor Green
        }
    } catch {
        $retryCount++
        Write-Host "      Backend not ready yet... Retrying in 2 seconds ($retryCount/$maxRetries)" -ForegroundColor Gray
        Start-Sleep -Seconds 2
    }
}

if (-not $backendReady) {
    Write-Host "[ERROR] Backend server failed to start within the expected time." -ForegroundColor Red
    exit 1
}

# Start the React Frontend
Write-Host "[3/3] Starting React frontend server..." -ForegroundColor Cyan
cd frontend
npm run dev
