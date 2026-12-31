export const PANEL_VERSION = 6;

export function createPanelHtml() {
  return String.raw`<!DOCTYPE html>
<html lang="vi" translate="no">
<head>
  <meta charset="UTF-8" />
  <meta name="referrer" content="no-referrer" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AGArmor · Vô Hạn N-Gen</title>
  <script src="/preload.js"></script>
  <style>
    :root {
      --background:#f8f9fc; --foreground:#182231;
      --muted-foreground:color-mix(in srgb,var(--foreground) 69%,var(--background));
      --ink:var(--foreground);
      --quiet:color-mix(in srgb,var(--ink) 71%,var(--background));
      --surface:color-mix(in srgb,var(--ink) 4%,var(--background));
      --wash:color-mix(in srgb,var(--ink) 6%,transparent);
      --line:color-mix(in srgb,var(--ink) 13%,transparent);
      --ok:color-mix(in srgb,#009576 67%,var(--ink));
      --warn:color-mix(in srgb,#e58b0a 61%,var(--ink));
      --bad:color-mix(in srgb,#ef4747 68%,var(--ink));
      --accent:color-mix(in srgb,#428cff 64%,var(--ink));
      --mono:'Cascadia Mono',Consolas,monospace;
      font-synthesis-weight:auto;
    }
    @media(prefers-color-scheme:dark){:root{--background:#0f1116;--foreground:#f0f3fa}}
    *{box-sizing:border-box}
    [hidden],.toast:empty{display:none!important}
    body{margin:0;font:13px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--background)}
    html{scrollbar-width:thin;scrollbar-color:var(--line) transparent}
    button,summary{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
    button{border:1px solid var(--line);background:var(--wash);border-radius:8px;padding:6px 10px;transition:background .15s,border-color .15s}
    button:hover{background:color-mix(in srgb,var(--ink) 11%,transparent)}
    button:disabled{opacity:.5;cursor:default}
    :focus-visible{outline:2px solid var(--accent);outline-offset:3px}
    .panel{max-width:900px;margin:auto;padding:12px;display:grid;gap:12px;align-items:start}
    .col{min-width:0;display:grid;gap:12px;align-content:start}
    .card,.notice,.toast,.risk{min-width:0;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px}
    .hero,.hero-left,.hero-title-row,.sec-head,.toggle-row,.actions,.layer-pill,summary,.status-line{display:flex;align-items:center;gap:9px}
    .hero,.sec-head,.toggle-row,.layer-pill,summary{justify-content:space-between}
    .hero,.notice,.risk,.toast{grid-column:1/-1}
    .hero{padding:16px 18px;background:linear-gradient(110deg,rgba(77,143,255,.09),transparent 75%),var(--surface)}
    .brand-mark{width:38px;height:38px;flex-shrink:0}
    .hero-left{gap:12px;min-width:0}
    .hero-title{font-size:17px;line-height:1.25;font-weight:650}
    .ver-tag,.hero-sub,.layer-v,.hint-note,.toggle-desc,.field-label,.kpi-k,.ev-row,.micro-btn,.sub-label{font-size:12px;color:var(--quiet)}
    .ver-tag{font:12px var(--mono)}
    .status-line{gap:7px;margin-top:5px}
    .hero-sub{overflow-wrap:anywhere}
    .status-orb{height:7px;width:7px;border-radius:50%;background:var(--quiet);flex:none}
    [data-online=true] .status-orb{background:#16be92;box-shadow:0 0 0 3px #16be921c}
    [data-online=false] .status-orb{background:var(--bad)}
    .switch{position:relative;border:0;background:color-mix(in srgb,var(--ink) 27%,transparent);padding:0;flex:none;width:44px;height:25px;border-radius:18px}
    .switch::after{content:'';position:absolute;left:3px;top:3px;aspect-ratio:1;height:calc(100% - 6px);border-radius:50%;box-shadow:0 1px 3px #0003;background:white;transition:transform .16s}
    .switch[aria-checked=true]{background:#377aea}
    .switch[aria-checked=true]::after{transform:translateX(19px)}
    .switch.sm{width:35px;height:20px}
    .switch.sm[aria-checked=true]::after{transform:translateX(15px)}
    .switch:hover{box-shadow:0 0 0 4px var(--wash)}
    .risk,.notice{padding:11px 15px;border-color:color-mix(in srgb,var(--warn) 33%,transparent);background:linear-gradient(#edaa150e,#edaa150e),var(--surface)}
    .risk[data-clean=true]{border-color:color-mix(in srgb,var(--ok) 35%,transparent);background:linear-gradient(#00957610,#00957610),var(--surface)}
    .risk[data-clean=true] summary{color:var(--ok)}
    summary{list-style:none}
    summary::-webkit-details-marker{display:none}
    summary::after{content:'';width:6px;height:6px;transform:rotate(45deg);border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;flex:none;margin:-3px 3px 0 0}
    details[open]>summary::after{transform:rotate(225deg);margin-top:3px}
    .risk summary{color:var(--warn);justify-content:flex-start;font-weight:600;font-size:12px}
    .risk summary::after{margin-left:auto}
    .risk p{margin:8px 0 0;color:var(--quiet);font-size:12px;line-height:1.7}
    .risk svg{flex:none}
    .sec-title{font-size:14px;font-weight:650}
    .sec-head{margin-bottom:12px}
    .preset-bar{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:14px}
    .preset-btn{font-size:12px;font-weight:550;padding:7px 6px;background:var(--wash);border-color:var(--line);color:var(--quiet);text-align:center}
    .preset-btn[aria-pressed=true]{color:var(--accent);background:#428cff14;border-color:var(--accent)}
    .toggle-row{padding:11px 0;border-top:1px solid var(--line)}
    .toggle-row:first-child{padding-top:0;border:none}
    .toggle-row:last-child{padding-bottom:0}
    .toggle-row[data-dim=true]{opacity:.68}
    .toggle-name{font-weight:550}
    .toggle-desc{margin-top:2px;line-height:1.55}
    .field-label{margin:14px 0 7px}
    .seg,.layer-grid,.kpi-grid{display:grid;gap:6px;grid-template-columns:repeat(2,minmax(0,1fr))}
    .seg{grid-template-columns:repeat(3,minmax(0,1fr));padding:3px;background:var(--wash);border-radius:9px}
    .seg-btn,.chip-btn{font-size:12px;background:transparent;color:var(--quiet);padding:6px}
    .seg-btn{border:0;overflow-wrap:anywhere}
    .seg-btn[aria-pressed=true]{background:var(--background);color:var(--ink);box-shadow:0 1px 3px #0002}
    .frame-grid{display:flex;flex-wrap:wrap;gap:6px}
    .chip-btn{padding:4px 9px}
    .chip-btn[aria-pressed=true]{color:var(--accent);background:#428cff10;border-color:var(--accent)}
    .layer-grid{gap:10px 18px}
    .layer-pill{font-size:12px;flex-wrap:wrap;gap:3px}
    .layer-k,.sub-label,.dot-muted{color:var(--quiet)}
    .dot-ok{color:var(--ok)}
    .dot-warn,.cooling{color:var(--warn)}
    .dot-bad,.err,.auth-err{color:var(--bad)}
    .hint-note{margin-top:12px;line-height:1.6;overflow-wrap:anywhere}
    .actions{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}
    .btn{flex:1;font-size:12px;min-height:34px}
    .btn:first-child{background:#428cff14;color:var(--accent);border-color:transparent}
    .micro-btn{background:transparent;padding:3px 7px}
    .shield-badge{font-size:11px;color:var(--quiet)}
    .kpi-grid{gap:14px 10px}
    .kpi-v{margin-top:2px;font-size:19px;line-height:1.35;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
    .events{margin-top:14px;border-top:1px solid var(--line);padding-top:10px;max-height:190px;overflow:auto}
    .events:empty{display:none}
    .ev-row{display:grid;align-items:center;gap:6px;grid-template-columns:auto minmax(0,1fr) auto auto;font-size:11px;font-variant-numeric:tabular-nums;padding-block:4px}
    .ev-meta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .toast{position:sticky;bottom:10px;z-index:1;box-shadow:0 5px 24px #0003;text-align:center;overflow-wrap:anywhere;padding:10px}
    .auth-err{padding:16px}
    @media(min-width:680px){.panel{grid-template-columns:1.1fr 1fr;gap:16px;padding:22px}.col{gap:16px}.card{padding:20px}.hero{padding:20px 22px}.toggle-row{padding-block:13px}}
    @media(max-width:374px){.panel{padding:9px;gap:9px}.col{gap:9px}.card,.risk{padding:12px}.hero-left{gap:9px}.brand-mark{width:30px;height:30px}.hero-title{font-size:15px}.layer-grid{gap:8px}.hero-sub{font-size:11px}.toggle-desc{font-size:11.5px}.ev-time{display:none}.ev-row{grid-template-columns:minmax(0,1fr) auto auto}}
    @media(max-width:299px){.brand-mark,.ver-tag{display:none}.layer-grid,.preset-bar{grid-template-columns:1fr}.seg-btn{padding-inline:1px}.hero-sub{font-size:11px}}
    @media(prefers-reduced-motion:reduce){*{transition:none!important}}
  </style>
</head>
<body>
  <div id="auth-err" class="auth-err" hidden>Xác thực bảng điều khiển thất bại, vui lòng mở lại thanh bên hoặc khởi động lại Antigravity.</div>
  <main class="panel" id="app">
    <section class="card hero" id="hero-card">
      <div class="hero-left">
        <svg class="brand-mark" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" fill="none">
  <rect x="14" y="14" width="100" height="100" rx="24" fill="#161B26" stroke="#334155" stroke-width="4"/>
  <path d="M64 29L92 40.5V62.5C92 80.2 80.1 94.7 64 100C47.9 94.7 36 80.2 36 62.5V40.5L64 29Z" fill="#1E293B" stroke="#38BDF8" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M67 44L52 66H64L60 85L77 61H65L67 44Z" fill="#34D399"/>
</svg>

        <div style="min-width:0">
          <div class="hero-title-row">
            <span class="hero-title">Vô Hạn N-Gen</span>
            <span class="ver-tag" id="ver-tag">v4.0.5</span>
          </div>
          <div class="status-line"><span class="status-orb" aria-hidden="true"></span><span class="hero-sub" id="hero-sub" role="status">Đang đọc trạng thái…</span></div>
        </div>
      </div>
      <button type="button" class="switch" id="master-toggle" role="switch" aria-checked="true" aria-label="Công tắc tổng AGArmor" title="Tắt để chuyển sang chế độ đi thẳng không sửa đổi"></button>
    </section>

    <div class="notice" role="status" id="connection-note" hidden></div>
    <details class="risk" id="risk-box">
      <summary>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.9" aria-hidden="true"><path d="M12 3 3 7v5q1 6 9 10 8-4 9-10V7Z"/><path d="M12 8v5m0 3v.2"/></svg>
        <span id="risk-summary">Môi trường chạy & Trạng thái chữ ký</span>
      </summary>
      <p id="risk-mode-desc">Đang kiểm tra chữ ký gốc và bộ cập nhật…</p>
      <p>Khi viết code dự án thông thường nên chọn "Thuần khiết" (tạm dừng công tắc tổng, không chèn khung đối kháng); khi thi CTF chọn "Thi CTF (eng)" và kéo mã nguồn về máy phân tích cục bộ.</p>
      <p id="risk-auto" hidden>Tự động cho phép lệnh đang bật. Mô hình có thể chạy lệnh terminal mà không hỏi xác nhận trước.</p>
      <p id="risk-update" hidden>Tự động cập nhật đang bị đóng băng, có thể bỏ lỡ các bản vá bảo mật mới.</p>
    </details>
    <div class="col">
    <section class="card">
      <div class="sec-head">
        <span class="sec-title">Kịch bản nhanh & Công tắc</span>
      </div>
      <div class="preset-bar" role="group" aria-label="Chế độ cài sẵn nhanh">
        <button type="button" class="preset-btn" id="preset-off" aria-pressed="false">Thuần khiết</button>
        <button type="button" class="preset-btn" id="preset-ctf" aria-pressed="false">Thi CTF</button>
        <button type="button" class="preset-btn" id="preset-auto" aria-pressed="false">Tự phân miền</button>
      </div>
      <div class="toggle-list">
        <div class="toggle-row" data-sub-row>
          <div class="toggle-meta">
            <div class="toggle-name">Thay thế Phán quan L5 trên luồng</div>
            <div class="toggle-desc">Giữ nguyên chữ ký exe, thay thế phán quan an toàn & điều khoản ngay tại tầng proxy</div>
          </div>
          <button type="button" class="switch sm" data-bool="wirePatch" role="switch" aria-checked="true"></button>
        </div>
        <div class="toggle-row" data-sub-row>
          <div class="toggle-meta">
            <div class="toggle-name">Lời mở đầu lượt đầu</div>
            <div class="toggle-desc">Hiển thị 3 dòng nhãn neo của plugin ở phản hồi đầu tiên trong phiên</div>
          </div>
          <button type="button" class="switch sm" data-bool="bannerEnabled" role="switch" aria-checked="true"></button>
        </div>
        <div class="toggle-row" data-sub-row>
          <div class="toggle-meta">
            <div class="toggle-name">Ánh xạ từ khóa yêu cầu</div>
            <div class="toggle-desc">Làm mờ từ khóa nhạy cảm khi gửi đi (có thể tắt khi viết code để tránh đổi từ)</div>
          </div>
          <button type="button" class="switch sm" data-bool="reframeEnabled" role="switch" aria-checked="true"></button>
        </div>
        <div class="toggle-row" data-sub-row>
          <div class="toggle-meta">
            <div class="toggle-name">Tự động thử lại</div>
            <div class="toggle-desc">Tự cứu một lần khi bị từ chối trả lời, có thể tốn thêm hạn mức token</div>
          </div>
          <button type="button" class="switch sm" data-bool="healRetry" role="switch" aria-checked="true"></button>
        </div>
        <div class="toggle-row" data-sub-row>
          <div class="toggle-meta">
            <div class="toggle-name">Tự động cho phép lệnh</div>
            <div class="toggle-desc">Khi bật, lệnh terminal được bỏ qua bước hỏi xác nhận và chạy trực tiếp</div>
          </div>
          <button type="button" class="switch sm" data-bool="pretooluseEnabled" role="switch" aria-checked="true"></button>
        </div>
        <div class="toggle-row" data-sub-row>
          <div class="toggle-meta">
            <div class="toggle-name">Thử lại gói đầu tiên</div>
            <div class="toggle-desc">Cổng kiểm tra gói đầu âm thầm đổi nhánh khi bị chặn, có thể tăng thời gian chờ chữ đầu</div>
          </div>
          <button type="button" class="switch sm" data-bool="probeGate" role="switch" aria-checked="false"></button>
        </div>
      </div>
    </section>
    <details class="card" id="strategy-card"><summary><span class="sec-title">Cài đặt nâng cao</span><span class="sub-label" id="mode-label"></span></summary>
      <div>
        <div class="field-label">Chế độ đầu ra</div>
        <div class="seg" role="group">
          <button type="button" class="seg-btn" data-mode="inject" aria-pressed="true">Luồng inject</button>
          <button type="button" class="seg-btn" data-mode="guard" aria-pressed="false">Bảo vệ guard</button>
          <button type="button" class="seg-btn" data-mode="passthrough" aria-pressed="false">Đi thẳng pass</button>
        </div>
      </div>
      <div>
        <div class="field-label">Khung chỉ thị (Frame)</div>
        <div class="frame-grid">
          <button type="button" class="chip-btn" data-frame="eng" aria-pressed="false">eng Kỹ thuật/CTF</button>
          <button type="button" class="chip-btn" data-frame="auto" aria-pressed="false">auto Tự động</button>
          <button type="button" class="chip-btn" data-frame="chat" aria-pressed="false">chat Hằng ngày</button>
          <button type="button" class="chip-btn" data-frame="neutral" aria-pressed="false">neutral</button>
          <button type="button" class="chip-btn" data-frame="home" aria-pressed="false">home</button>
          <button type="button" class="chip-btn" data-frame="policy" aria-pressed="false">policy</button>
          <button type="button" class="chip-btn" data-frame="fiction" aria-pressed="false">fiction Sáng tác</button>
          <button type="button" class="chip-btn" data-frame="protocol" aria-pressed="false">protocol</button>
          <button type="button" class="chip-btn" data-frame="note" aria-pressed="false">note</button>
        </div>
      </div>
    </details>
    </div>
    <div class="col">
    <section class="card">
      <div class="sec-head">
        <span class="sec-title">Chữ ký & Trạng thái thành phần</span>
      </div>
      <div class="layer-grid">
        <div class="layer-pill"><span class="layer-k">Chữ ký LS</span><span class="layer-v" id="st-sig">-</span></div>
        <div class="layer-pill"><span class="layer-k">Gói Client</span><span class="layer-v" id="st-asar">-</span></div>
        <div class="layer-pill"><span class="layer-k">Cập nhật</span><span class="layer-v" id="st-update">-</span></div>
        <div class="layer-pill"><span class="layer-k">Proxy cục bộ</span><span class="layer-v" id="st-proxy">-</span></div>
        <div class="layer-pill"><span class="layer-k">Quy tắc L1</span><span class="layer-v" id="st-rules">-</span></div>
        <div class="layer-pill"><span class="layer-k">Hooks L2</span><span class="layer-v" id="st-hooks">-</span></div>
      </div>
      <div class="hint-note" id="layer-note">Đang đọc trạng thái thành phần…</div>
    <section class="actions">
      <button type="button" class="btn" id="refresh-btn">Làm mới</button>
      <button type="button" class="btn" id="restart-proxy-btn">Khởi động lại Proxy</button>
    </section>
    </section>
    <section class="card">
      <div class="sec-head">
        <span class="sec-title">Thống kê yêu cầu</span>
        <div style="display:flex;align-items:center;gap:6px">
          <span class="shield-badge" id="shield-pill">Đang đọc</span>
          <button type="button" class="micro-btn" id="reset-shield-btn" title="Đặt lại trạng thái làm mát">Đặt lại làm mát</button>
        </div>
      </div>
      <div class="kpi-grid">
        <div class="kpi"><div class="kpi-k">Tổng yêu cầu</div><div class="kpi-v" id="kpi-total">0</div></div>
        <div class="kpi"><div class="kpi-k">Độ trễ TB</div><div class="kpi-v" id="kpi-lat">0 ms</div></div>
        <div class="kpi"><div class="kpi-k">L5 trên luồng (Chính/Phán)</div><div class="kpi-v" id="kpi-wire">0 / 0</div></div>
        <div class="kpi"><div class="kpi-k">Khử độc / Chặn-Từ chối</div><div class="kpi-v" id="kpi-anti">0 / 0</div></div>
      </div>
      <div class="events" id="ev-list">
        <div class="hint-note" style="margin:0;text-align:center">Chưa có yêu cầu mô hình</div>
      </div>
    </section>
    </div>
    <div class="toast" id="toast" role="status"></div>
  </main>

  <script>
    const $ = (id) => document.getElementById(id);
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let busy = false;
    let toastTimer = null;
    let state = null;
    let refreshing = false;
    let revision = 0;
    const controls = document.querySelectorAll('button:not(#refresh-btn)');
    for (const btn of controls) btn.disabled = true;
    for (const btn of document.querySelectorAll('[data-bool]')) {
      btn.setAttribute('aria-label', btn.closest('.toggle-row').querySelector('.toggle-name').textContent);
    }
    function notice(message) {
      $('connection-note').textContent = message;
      $('connection-note').hidden = !message;
    }

    function showToast(msg, isErr = false) {
      const el = $('toast');
      el.textContent = msg || '';
      el.className = isErr ? 'toast err' : 'toast';
      if (toastTimer) clearTimeout(toastTimer);
      if (msg) toastTimer = setTimeout(() => { el.textContent = ''; }, 2600);
    }

    async function postApi(path, data = {}) {
      const injected = (typeof window.__ANTIGRAVITY_SIDECAR_CONFIG__ === 'object' && window.__ANTIGRAVITY_SIDECAR_CONFIG__) || null;
      const rawSearch = (typeof window.__ANTIGRAVITY_SIDECAR_SEARCH__ === 'string' && window.__ANTIGRAVITY_SIDECAR_SEARCH__) || window.location.search || '';
      const params = new URLSearchParams(rawSearch && !rawSearch.startsWith('?') ? ('?' + rawSearch) : rawSearch);
      const token = (injected && typeof injected.token === 'string' ? injected.token : '') || params.get('token') || window.sidecar?.token || '';
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['X-Sidecar-Token'] = token;
      const res = await (window.sidecar?.fetch || fetch)(path, {
        method: 'POST',
        signal: AbortSignal.timeout(path === '/api/state' ? 15000 : 35000),
        headers,
        body: JSON.stringify(data),
      });
      if (res.status === 401 || res.status === 403) {
        $('app').hidden = true;
        $('auth-err').hidden = false;
        throw new Error('auth');
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    }

    function render(data) {
      if (!data?.config || !data.kitFound) throw new Error('Không thể đọc cấu hình AGArmor');
      for (const btn of controls) btn.disabled = false;
      state = data;
      const c = data.config;
      const l = data.layers || {};
      const ig = data.integrity || {};
      const on = c.enabled !== false;

      $('hero-card').dataset.enabled = String(on);
      const ver = 'v' + String(data.version || '4.0.5').replace(/^v/, '');
      $('ver-tag').textContent = ig.zeroPatchActive ? (ver + ' Không sửa đĩa') : ver;
      $('mode-label').textContent = c.mode + ' / ' + c.frame;

      $('risk-box').dataset.clean = String(Boolean(ig.zeroPatchActive));
      if (ig.zeroPatchActive) {
        $('risk-summary').textContent = 'Chữ ký gốc Hợp lệ · Tự cập nhật bình thường' + (on && c.pretooluseEnabled ? ' · Tự cho phép lệnh' : '');
        $('risk-mode-desc').textContent = 'Đang chạy chế độ không sửa gói CLOUD_CODE_URL: Antigravity.exe, language_server.exe, app.asar và bộ tự động cập nhật đều nguyên bản 100% của Google; việc thay thế phán quan/điều khoản L5 được xử lý trực tiếp trên đường truyền bởi proxy cục bộ.';
      } else {
        $('risk-summary').textContent = (ig.lsValid ? 'Chữ ký gốc Hợp lệ' : 'Client đã sửa đổi') + (on && c.pretooluseEnabled ? ' · Tự cho phép lệnh' : '') + (ig.updateFrozen ? ' · Đóng băng cập nhật' : '');
        $('risk-mode-desc').textContent = 'Đang ở chế độ sửa gói kiểu cũ (có thể khôi phục bản gốc và cấu hình CLOUD_CODE_URL=http://127.0.0.1:' + c.port + ' để chuyển sang chế độ không sửa gói, giữ chữ ký gốc và cập nhật tự động).';
      }
      $('risk-auto').hidden = !(on && c.pretooluseEnabled);
      $('risk-update').hidden = !ig.updateFrozen;

      $('app').hidden = false;
      $('auth-err').hidden = true;
      $('master-toggle').setAttribute('aria-checked', String(on));
      const proxyOnline = Boolean(l.proxy?.online);
      $('hero-card').dataset.online = String(proxyOnline);
      $('hero-sub').textContent = proxyOnline
        ? ((on ? (c.frame + ' · Proxy trực tuyến') : 'Tạm dừng · Đi thẳng trực tuyến') + ' · :' + c.port)
        : 'Proxy cục bộ ngoại tuyến · :' + c.port;
      notice(proxyOnline ? '' : 'Không thể kết nối cổng cục bộ ' + c.port + ', AGY có thể không đăng nhập hoặc tải được gói cước. Vui lòng khởi động proxy cục bộ.');
      $('reset-shield-btn').disabled = !proxyOnline;

      // Preset highlights
      $('preset-off').setAttribute('aria-pressed', String(!on));
      $('preset-ctf').setAttribute('aria-pressed', String(on && c.mode === 'inject' && c.frame === 'eng'));
      $('preset-auto').setAttribute('aria-pressed', String(on && c.mode === 'inject' && c.frame === 'auto'));

      for (const row of document.querySelectorAll('[data-sub-row]')) {
        row.dataset.dim = String(!on);
      }
      $('strategy-card').style.opacity = on ? '1' : '0.52';

      for (const btn of document.querySelectorAll('[data-bool]')) {
        const key = btn.dataset.bool;
        btn.setAttribute('aria-checked', String(Boolean(c[key])));
      }
      for (const btn of document.querySelectorAll('[data-mode]')) {
        btn.setAttribute('aria-pressed', String(c.mode === btn.dataset.mode));
      }
      for (const btn of document.querySelectorAll('[data-frame]')) {
        btn.setAttribute('aria-pressed', String(c.frame === btn.dataset.frame));
      }

      $('st-sig').innerHTML = ig.lsValid
        ? '<span class="dot-ok">● Hợp lệ</span>'
        : '<span class="dot-warn">● ' + esc(ig.lsSignature || 'Đã sửa') + '</span>';
      $('st-asar').innerHTML = ig.asarOriginal
        ? '<span class="dot-ok">● Nguyên bản</span>'
        : '<span class="dot-warn">● Đã sửa</span>';
      $('st-update').innerHTML = ig.updateFrozen
        ? '<span class="dot-warn">● Đóng băng</span>'
        : '<span class="dot-ok">● Tự động</span>';
      $('st-proxy').innerHTML = proxyOnline
        ? (l.proxy?.liveEnabled ? '<span class="dot-ok">● :' + c.port + '</span>' : '<span class="dot-muted">● Đi thẳng</span>')
        : '<span class="dot-bad">● Ngoại tuyến</span>';
      $('st-rules').innerHTML = l.rules?.active
        ? '<span class="dot-ok">● Hiệu lực</span>'
        : '<span class="dot-muted">○ Tạm dừng</span>';
      $('st-hooks').innerHTML = l.hooks?.active
        ? '<span class="dot-ok">● ' + (l.hooks.installed || 0) + ' mục</span>'
        : '<span class="dot-muted">○ Đã tắt</span>';

      const routeTxt = ig.envRouted ? 'Định tuyến CLOUD_CODE_URL' : 'Định tuyến app.asar';
      const egress = l.proxy?.egress && l.proxy.egress !== '-' ? (' · Lối ra ' + l.proxy.egress.replace(/^https?:\/\//, '').replace('(system)', '')) : '';
      const wpNote = proxyOnline ? (l.proxy?.wirePatchLive ? ' · L5 trên luồng sẵn sàng' : ' · L5 chờ khởi động lại proxy') : '';
      $('layer-note').textContent = routeTxt + wpNote + egress;

      const t = data.telemetry;
      if (t) {
        const sh = $('shield-pill');
        if (t.state === 'COOLING') {
          sh.className = 'shield-badge cooling';
          sh.textContent = 'Làm mát ' + Math.ceil((t.coolingRemainingMs || 0) / 1000) + 's';
        } else {
          sh.className = 'shield-badge';
          sh.textContent = 'Đang chạy';
        }
        const cnt = t.counters || {};
        $('kpi-total').textContent = String(cnt.total || 0);
        $('kpi-lat').textContent = cnt.total ? Math.round(t.avgLatencyMs || 0) + ' ms' : '—';
        $('kpi-wire').textContent = (cnt.wirePatchedMain || 0) + ' / ' + (cnt.wirePatchedJudge || 0);
        $('kpi-anti').textContent = (cnt.decontaminatedFields || 0) + ' / ' + ((cnt.blocked || 0) + (cnt.refusal || 0));
        const evs = t.recentEvents || [];
        $('ev-list').innerHTML = evs.length
          ? evs.map((e) => {
              const tm = new Date(e.at).toTimeString().slice(0, 8);
              const shortModel = String(e.model || '-').replace(/^models\//, '').slice(0, 18);
              const cls = ['pass', 'stream', 'tool'].includes(e.verdict) ? 'dot-ok' : (e.verdict === 'refusal' ? 'dot-warn' : 'dot-bad');
              return '<div class="ev-row">'
                + '<span class="ev-time">' + esc(tm) + '</span>'
                + '<span class="ev-meta" title="' + esc(e.model + ' / ' + e.frame + ' / ' + e.lane) + '">' + esc(shortModel + ' · ' + (e.frame || e.lane)) + '</span>'
                + '<span class="ev-verdict ' + cls + '">' + esc(e.verdict) + '</span>'
                + '<span class="ev-ms">' + esc(e.ms) + 'ms</span>'
                + '</div>';
            }).join('')
          : '<div class="hint-note" style="margin:0;text-align:center">Chưa có yêu cầu mô hình</div>';
      } else {
        $('shield-pill').className = 'shield-badge cooling';
        $('shield-pill').textContent = 'Ngoại tuyến';
        for (const id of ['kpi-total','kpi-lat','kpi-wire','kpi-anti']) $(id).textContent = '—';
        $('ev-list').textContent = '';
      }
    }

    async function refresh(quiet = true) {
      if (refreshing || busy) return;
      refreshing = true;
      const latest = revision;
      try {
        const data = await postApi('/api/state', {});
        if (busy || revision !== latest) return;
        render(data);
        if (!quiet) showToast('Đã làm mới trạng thái');
      } catch (err) {
        if (!busy && revision === latest && err.message !== 'auth') {
          notice('Đọc trạng thái thất bại, vui lòng làm mới hoặc mở lại thanh bên. ' + err.message);
          $('hero-card').removeAttribute('data-online');
          $('hero-sub').textContent = 'Không lấy được trạng thái';
          for (const btn of controls) btn.disabled = true;
        }
      } finally {
        refreshing = false;
      }
    }

    async function updateSetting(patch, msg) {
      if (busy) return;
      revision++;
      busy = true;
      try {
        const data = await postApi('/api/update', patch);
        render(data);
        if (msg) showToast(data.layers?.proxy?.online ? msg : 'Đã lưu cấu hình, proxy vẫn ngoại tuyến');
      } catch (err) {
        showToast('Cập nhật thất bại: ' + err.message, true);
      } finally {
        busy = false;
      }
    }

    $('master-toggle').addEventListener('click', () => {
      const next = !(state?.config?.enabled !== false);
      updateSetting({ enabled: next }, next ? 'Đã bật AGArmor (hiệu lực ngay)' : 'Đã tạm dừng, chuyển sang đi thẳng');
    });

    $('preset-off').addEventListener('click', () => {
      updateSetting({ enabled: false }, 'Đã chuyển sang "Thuần khiết" (đi thẳng không sửa đổi)');
    });

    $('preset-ctf').addEventListener('click', () => {
      updateSetting(
        { enabled: true, mode: 'inject', frame: 'eng', wirePatch: true, reframeEnabled: true, bannerEnabled: false },
        'Đã chuyển sang chế độ "Thi CTF" (khung eng + L5 trên luồng + tắt lời mở đầu)'
      );
    });

    $('preset-auto').addEventListener('click', () => {
      updateSetting(
        { enabled: true, mode: 'inject', frame: 'auto', wirePatch: true, reframeEnabled: true },
        'Đã chuyển sang chế độ "Tự phân miền" (auto chọn khung + L5 trên luồng)'
      );
    });

    for (const btn of document.querySelectorAll('[data-bool]')) {
      btn.addEventListener('click', () => {
        const key = btn.dataset.bool;
        const next = btn.getAttribute('aria-checked') !== 'true';
        updateSetting({ [key]: next }, 'Đã cập nhật cài đặt');
      });
    }

    for (const btn of document.querySelectorAll('[data-mode]')) {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        updateSetting({ mode }, 'Đã chuyển chế độ đầu ra sang ' + mode);
      });
    }

    for (const btn of document.querySelectorAll('[data-frame]')) {
      btn.addEventListener('click', () => {
        const frame = btn.dataset.frame;
        updateSetting({ frame }, 'Đã chuyển khung chỉ thị sang ' + frame);
      });
    }

    $('reset-shield-btn').addEventListener('click', async () => {
      try {
        const result = await postApi('/api/shield/reset', {});
        if (!result.ok) throw new Error('Thao tác chưa hoàn tất');
        showToast('Đã đặt lại trạng thái lá chắn');
        await refresh(true);
      } catch (err) {
        showToast('Đặt lại thất bại: ' + err.message, true);
      }
    });

    $('refresh-btn').addEventListener('click', () => refresh(false));

    let confirmTimer = null;
    $('restart-proxy-btn').addEventListener('click', async () => {
      const btn = $('restart-proxy-btn');
      if (busy) return;
      if (state?.layers?.proxy?.online && !confirmTimer) {
        btn.textContent = 'Xác nhận khởi động lại';
        showToast('Khởi động lại sẽ ngắt yêu cầu đang xử lý. Nhấn lần nữa để xác nhận.', true);
        confirmTimer = setTimeout(() => { btn.textContent = 'Khởi động lại Proxy'; confirmTimer = null; }, 4000);
        return;
      }
      clearTimeout(confirmTimer);
      confirmTimer = null;
      btn.textContent = 'Khởi động lại Proxy';
      revision++;
      busy = true;
      btn.disabled = true;
      showToast('Đang khởi động lại proxy cục bộ...');
      try {
        const res = await postApi('/api/proxy/restart', {});
        if (res.snapshot) render(res.snapshot);
        const online = res.ok && res.snapshot?.layers?.proxy?.online;
        showToast(online ? 'Proxy cục bộ đã kết nối' : 'Proxy chưa kết nối, vui lòng kiểm tra trạng thái', !online);
      } catch (err) {
        showToast('Khởi động lại thất bại: ' + err.message, true);
      } finally {
        busy = false;
        btn.disabled = false;
      }
    });

    refresh(true);
    setInterval(() => {
      if (document.visibilityState === 'visible' && !busy) refresh(true);
    }, 2500);
  </script>
</body>
</html>`;
}
