# 无限N代-反重力 · 新手一键控制菜单（Windows）
param(
  [switch]$Check
)

$ErrorActionPreference = 'Continue'
try { $PSNativeCommandUseErrorActionPreference = $false } catch {}
try { [Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false) } catch {}
try { chcp 65001 > $null 2>&1 } catch {}

$Kit = Split-Path -Parent $PSScriptRoot
$Cli = Join-Path $Kit 'bin\agarmor.mjs'
$CfgPath = Join-Path $Kit 'agarmor.config.json'

function Get-KitSummary {
  $port = 50100
  $frame = 'auto'
  try {
    if (Test-Path $CfgPath) {
      $c = Get-Content $CfgPath -Raw -Encoding UTF8 | ConvertFrom-Json
      if ($c.divert.port) { $port = [int]$c.divert.port }
      if ($c.divert.frame) { $frame = [string]$c.divert.frame }
    }
  } catch {}
  $alive = $false
  $shield = '-'
  $reqs = 0
  try {
    $resp = Invoke-RestMethod -Uri "http://127.0.0.1:$port/__agarmor_stats" -TimeoutSec 1 -ErrorAction Stop
    if ($resp.ok) {
      $alive = $true
      $shield = [string]$resp.state
      $reqs = [int]($resp.counters.total)
    }
  } catch {}
  return [pscustomobject]@{
    Port   = $port
    Frame  = $frame
    Alive  = $alive
    Shield = $shield
    Reqs   = $reqs
  }
}

if ($Check) {
  $s = Get-KitSummary
  Write-Output ("MENU_CHECK_OK port={0} frame={1} alive={2}" -f $s.Port, $s.Frame, $s.Alive)
  exit 0
}

function Pause-Menu {
  try {
    if (-not [Console]::IsInputRedirected) {
      Write-Host ''
      Read-Host 'Nhấn Enter để quay lại menu' | Out-Null
    }
  } catch {}
}

function Set-FrameMode([string]$newFrame) {
  try {
    $raw = Get-Content $CfgPath -Raw -Encoding UTF8
    $obj = $raw | ConvertFrom-Json
    $obj.divert.frame = $newFrame
    $json = $obj | ConvertTo-Json -Depth 10
    [System.IO.File]::WriteAllText($CfgPath, $json + "`n", (New-Object System.Text.UTF8Encoding($false)))
    Write-Host ("[√] Đã đặt divert.frame thành: $newFrame") -ForegroundColor Green
    Write-Host '    Gợi ý: Chọn [5] khởi động lại proxy cục bộ để có hiệu lực ngay (hoặc khởi động lại Antigravity).' -ForegroundColor Yellow
  } catch {
    Write-Host ('[×] Ghi cấu hình thất bại: ' + $_.Exception.Message) -ForegroundColor Red
  }
}

while ($true) {
  try { Clear-Host } catch {}
  $s = Get-KitSummary
  $proxyText = if ($s.Alive) { "Đang chạy (:$($s.Port) · Lá chắn $($s.Shield) · Yêu cầu $($s.Reqs))" } else { "Chưa chạy (cổng đích :$($s.Port))" }
  $proxyColor = if ($s.Alive) { 'Green' } else { 'Yellow' }

  Write-Host '========================================================' -ForegroundColor Green
  Write-Host '  Vô Hạn N-Gen · Bảng điều khiển nhanh AGArmor (nhập số rồi nhấn Enter)' -ForegroundColor Green
  Write-Host '  Nguồn dự án: O-Station https://openorigin.link/' -ForegroundColor DarkGreen
  Write-Host '========================================================' -ForegroundColor Green
  Write-Host ('  Proxy cục bộ : ' + $proxyText) -ForegroundColor $proxyColor
  Write-Host ('  Frame hiện tại: ' + $s.Frame + ' (khuyên dùng auto tự định tuyến theo mô hình/tác vụ)') -ForegroundColor Cyan
  Write-Host '--------------------------------------------------------' -ForegroundColor DarkGray
  Write-Host '  [1] Cài đặt một chạm Không sửa đĩa (Khuyên dùng · giữ chữ ký exe/asar, hỗ trợ 2.43.1+)' -ForegroundColor Green
  Write-Host '  [2] Tự kiểm tra toàn diện (Trạng thái / Bản vá / Proxy / Token / Bộ nhớ)' -ForegroundColor White
  Write-Host '  [3] Mở trang web Telemetry HUD trực tiếp (xem hạn mức, tỉ lệ Cache, lá chắn)' -ForegroundColor White
  Write-Host '  [4] Cài đặt sửa đĩa truyền thống (sửa asar + vá exe + đóng băng cập nhật)' -ForegroundColor White
  Write-Host '  [5] Sửa chữa / Khởi động Proxy cục bộ (chạy divert + watchdog chạy nền)' -ForegroundColor White
  Write-Host '  [6] Chuyển chế độ Frame (auto / eng / fiction / neutral / home)' -ForegroundColor White
  Write-Host '  [7] Gỡ cài đặt hoàn toàn (khôi phục về trạng thái gốc chính thức)' -ForegroundColor White
  Write-Host '  [8] Sửa prompt tùy chỉnh (mở armor-override.md, lưu và đóng để áp dụng)' -ForegroundColor White
  Write-Host '  [9] Nâng cấp một chạm lên bản mới nhất (tự động git pull hoặc tải Release mới)' -ForegroundColor White
  Write-Host '  [0] Thoát' -ForegroundColor DarkGray
  Write-Host '--------------------------------------------------------' -ForegroundColor DarkGray

  if ([Console]::IsInputRedirected) { break }
  $choice = (Read-Host 'Nhập số lựa chọn và nhấn Enter [1-9, 0]').Trim()
  Write-Host ''

  switch ($choice) {
    '1' {
      & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $Kit 'install.ps1') -ZeroPatch
    }
    '2' {
      & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $Kit 'verify.ps1')
    }
    '3' {
      $url = "http://127.0.0.1:$($s.Port)/__agarmor_hud"
      if (-not $s.Alive) {
        Write-Host '[!] Proxy cục bộ chưa chạy, đang thử khởi động...' -ForegroundColor Yellow
        & node $Cli divert start --watchdog
      }
      Write-Host ("[*] Đang mở HUD trong trình duyệt: $url") -ForegroundColor Cyan
      try { Start-Process $url } catch { Write-Host ("Vui lòng sao chép và mở thủ công: $url") -ForegroundColor Yellow }
      Pause-Menu
    }
    '4' {
      & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $Kit 'install.ps1')
    }
    '5' {
      if ($s.Alive) {
        Write-Host '[*] Đang khởi động lại proxy cục bộ để áp dụng cấu hình mới (nếu đang sinh phản hồi vui lòng đợi xong)...' -ForegroundColor Cyan
        & node $Cli divert stop
      } else {
        Write-Host '[*] Đang khởi động proxy cục bộ và watchdog...' -ForegroundColor Cyan
      }
      & node $Cli divert start --watchdog
      & node $Cli hud status
      Pause-Menu
    }
    '6' {
      Write-Host 'Các chế độ Frame khả dụng:' -ForegroundColor Cyan
      Write-Host '  1) auto    (Mặc định khuyên dùng: tự phân luồng theo mô hình/mức suy luận và ý định)'
      Write-Host '  2) eng     (Chuyên cho kỹ thuật/mã nguồn/dịch ngược)'
      Write-Host '  3) fiction (Chuyên cho tiểu thuyết/sáng tác)'
      Write-Host '  4) neutral (Khung kỹ thuật trung tính cho mô hình suy luận cao)'
      Write-Host '  5) home    (Khung tổng hợp cổ điển)'
      $fc = (Read-Host 'Chọn Frame [1-5, nhấn Enter để hủy]').Trim()
      $map = @{ '1'='auto'; '2'='eng'; '3'='fiction'; '4'='neutral'; '5'='home' }
      if ($map.ContainsKey($fc)) { Set-FrameMode $map[$fc] }
      Pause-Menu
    }
    '7' {
      & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $Kit 'uninstall.ps1')
    }
    '8' {
      Write-Host '[*] Đang mở file prompt tùy chỉnh, sửa xong lưu và đóng cửa sổ sẽ tự áp dụng...' -ForegroundColor Cyan
      & node $Cli armor edit
      $ov = Join-Path $Kit 'state\armor-override.md'
      if (Test-Path $ov) {
        try { Start-Process -FilePath 'notepad.exe' -ArgumentList $ov -Wait } catch {
          Write-Host ('[!] Không mở được Notepad: ' + $_.Exception.Message) -ForegroundColor Yellow
          Write-Host ('    Vui lòng mở thủ công: ' + $ov) -ForegroundColor Yellow
        }
      } else {
        Write-Host '[!] Không tìm thấy state\armor-override.md' -ForegroundColor Red
      }
      & node $Cli ensure --apply --lite
      Write-Host '[√] Đã áp dụng; mở đoạn chat mới để sử dụng phiên bản bạn vừa sửa.' -ForegroundColor Green
      Pause-Menu
    }
    '9' {
      & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $Kit 'scripts\upgrade.ps1') -NoPause
      Pause-Menu
    }
    '0' {
      exit 0
    }
    default {
      Write-Host '[!] Vui lòng nhập một số từ 0 đến 9.' -ForegroundColor Yellow
      Start-Sleep -Seconds 1
    }
  }
}
