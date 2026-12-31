#!/usr/bin/env bash
# 无限N代-反重力 · 新手一键控制菜单（macOS / Linux）
set -u

KIT="$(cd "$(dirname "$0")" && pwd)"
CLI="$KIT/bin/agarmor.mjs"
OS="$(uname -s)"

port_of() {
  node -e "const fs=require('fs');try{const c=JSON.parse(fs.readFileSync(process.argv[1],'utf8').replace(/^\uFEFF/,''));console.log(c?.divert?.port||50100)}catch{console.log(50100)}" "$KIT/agarmor.config.json" 2>/dev/null || echo 50100
}

frame_of() {
  node -e "const fs=require('fs');try{const c=JSON.parse(fs.readFileSync(process.argv[1],'utf8').replace(/^\uFEFF/,''));console.log(c?.divert?.frame||'auto')}catch{console.log('auto')}" "$KIT/agarmor.config.json" 2>/dev/null || echo auto
}

if [ "${1:-}" = "--check" ]; then
  echo "MENU_CHECK_OK os=$OS port=$(port_of) frame=$(frame_of)"
  exit 0
fi

pause_menu() {
  echo ""
  read -r -p "Nhấn Enter để quay lại menu..." _ || true
}

while true; do
  PORT="$(port_of)"
  FRAME="$(frame_of)"
  ALIVE="Chưa chạy"
  if command -v curl >/dev/null 2>&1 && curl -fsS --noproxy '*' "http://127.0.0.1:$PORT/__agarmor_alive" >/dev/null 2>&1; then
    ALIVE="Đang chạy (:$PORT)"
  fi

  echo "========================================================"
  echo "  Vô Hạn N-Gen · Bảng điều khiển nhanh AGArmor ($OS)"
  echo "  Nguồn dự án: O-Station https://openorigin.link/"
  echo "========================================================"
  echo "  Proxy cục bộ  : $ALIVE"
  echo "  Frame hiện tại: $FRAME (khuyên dùng auto)"
  echo "--------------------------------------------------------"
  echo "  [1] Cài đặt / Nâng cấp & Sửa chữa một chạm (Toàn phần · Khuyên dùng)"
  echo "  [2] Tự kiểm tra một chạm (status + verify + hud status)"
  echo "  [3] Mở trang web Telemetry HUD trực tiếp"
  echo "  [4] Cài đặt gọn nhẹ không sửa ứng dụng gốc (--native)"
  echo "  [5] Sửa chữa / Khởi động Proxy cục bộ"
  echo "  [6] Gỡ cài đặt hoàn toàn"
  echo "  [0] Thoát"
  echo "--------------------------------------------------------"
  read -r -p "Nhập số lựa chọn và nhấn Enter [1-6, 0]: " CHOICE || exit 0
  echo ""

  case "$CHOICE" in
    1)
      if [ "$OS" = "Darwin" ]; then bash "$KIT/install.sh"; else bash "$KIT/install-linux.sh"; fi
      pause_menu
      ;;
    2)
      node "$CLI" status || true
      echo ""
      node "$CLI" verify || true
      echo ""
      node "$CLI" hud status || true
      pause_menu
      ;;
    3)
      if [ "$ALIVE" = "Chưa chạy" ]; then
        echo "[!] Proxy cục bộ chưa chạy, đang thử khởi động..."
        node "$CLI" divert start || true
      fi
      URL="http://127.0.0.1:$PORT/__agarmor_hud"
      echo "[*] Địa chỉ HUD: $URL"
      if [ "$OS" = "Darwin" ]; then open "$URL" >/dev/null 2>&1 || true
      elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL" >/dev/null 2>&1 || true
      fi
      pause_menu
      ;;
    4)
      node "$CLI" install --native --apply
      node "$CLI" verify --native
      pause_menu
      ;;
    5)
      if [ "$ALIVE" != "Chưa chạy" ]; then
        node "$CLI" divert stop || true
      fi
      node "$CLI" divert start
      node "$CLI" hud status || true
      pause_menu
      ;;
    6)
      if [ "$OS" = "Darwin" ]; then bash "$KIT/uninstall.sh"; else bash "$KIT/uninstall-linux.sh"; fi
      pause_menu
      ;;
    0)
      exit 0
      ;;
    *)
      echo "[!] Vui lòng nhập một số từ 0 đến 6."
      ;;
  esac
done
