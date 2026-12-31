Write-Host "=== CEK SYARAT LAPTOP UNTUK REMOTION ===" -ForegroundColor Cyan

if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Host "[OK] Node.js: $(node -v)" -ForegroundColor Green
} else {
    Write-Host "[BELUM] Node.js belum terpasang! Unduh LTS di https://nodejs.org" -ForegroundColor Red
}

if (Get-Command npm -ErrorAction SilentlyContinue) {
    Write-Host "[OK] npm: $(npm -v)" -ForegroundColor Green
} else {
    Write-Host "[BELUM] npm belum terdeteksi (ikut terpasang bersama Node.js)." -ForegroundColor Red
}

$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
if (Test-Path $chrome) {
    Write-Host "[OK] Google Chrome ditemukan: $chrome" -ForegroundColor Green
} elseif (Test-Path $edge) {
    Write-Host "[OK] Microsoft Edge ditemukan (bisa dipakai sebagai pengganti Chrome): $edge" -ForegroundColor Yellow
} else {
    Write-Host "[BELUM] Chrome/Edge tidak ditemukan di lokasi standar." -ForegroundColor Red
}

if (Get-Command ffmpeg -ErrorAction SilentlyContinue) {
    Write-Host "[OK] ffmpeg tersedia." -ForegroundColor Green
} else {
    Write-Host "[INFO] ffmpeg belum terpasang (opsional; Remotion tetap bisa render tanpa ffmpeg terpisah)." -ForegroundColor Yellow
}

Write-Host "`nSelesai!" -ForegroundColor Cyan
