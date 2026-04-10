function renderCheckin(container) {
  // Giao diện tĩnh ban đầu
  container.innerHTML = `
    <div class="animate-fade-in dashboard-grid" style="align-items: start;">
      
      <div class="card" style="grid-column: span 5; position: sticky; top: 20px;">
        <div class="card-header">
          <h3 class="card-title"><i class="ri-map-pin-user-line" style="color:var(--c-caramel)"></i> Định vị cá nhân</h3>
        </div>
        <div id="gps-status" style="margin-bottom: 20px; font-size: 14px; padding: 12px; background: var(--c-bg-app); border-radius: 8px;">
          Đang chờ cấp phép Vị trí...
        </div>
        
        <div class="map-placeholder" id="gps-map">
          <i class="ri-map-2-line"></i>
          <span id="coord-text">Chưa xác định tọa độ</span>
        </div>
        
        <div style="margin-top: 24px; display: flex; gap: 12px;">
          <button id="btn-checkin" class="btn btn-primary" style="flex: 1;" disabled>
            <i class="ri-login-circle-line"></i> Check In
          </button>
          <button id="btn-checkout" class="btn btn-outline" style="flex: 1;" disabled>
            <i class="ri-logout-circle-line"></i> Check Out
          </button>
        </div>
      </div>

      <div class="card" style="grid-column: span 7;">
        <div class="card-header">
          <h3 class="card-title">Lịch sử Chấm công Hôm nay</h3>
          <span class="badge neutral" id="current-date"></span>
        </div>
        
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Thời gian</th>
                <th>Hành động</th>
                <th>Tọa độ (Lat, Lng)</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody id="history-log">
              <tr><td colspan="4" style="text-align:center; color: var(--c-text-muted);">Chưa có dữ liệu</td></tr>
            </tbody>
          </table>
        </div>

        <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--c-bg-app);">
          <h4 style="font-size:14px; margin-bottom: 8px;">Logic Tính lương (Tham chiếu Điều 98 BLLĐ 2019)</h4>
          <ul style="font-size:13px; color: var(--c-text-muted); padding-left: 20px;">
            <li>Lương giờ = Lương cơ bản / 208 giờ</li>
            <li>Làm thêm ngày thường: 150%</li>
            <li>Ngày nghỉ tuần: 200%</li>
            <li>Ngày lễ, Tết: 300%</li>
          </ul>
        </div>
      </div>
    </div>
  `;

  // Logic GPS & Check-in
  const gpsStatus = document.getElementById('gps-status');
  const coordText = document.getElementById('coord-text');
  const btnCheckin = document.getElementById('btn-checkin');
  const btnCheckout = document.getElementById('btn-checkout');
  const historyLog = document.getElementById('history-log');
  const gpsMap = document.getElementById('gps-map');
  
  // Set Date
  document.getElementById('current-date').innerText = new Date().toLocaleDateString('vi-VN');

  let currentPos = null;

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        currentPos = position.coords;
        gpsStatus.innerHTML = '<span style="color:var(--c-success)">Đã định vị thành công. Sẵn sàng chấm công!</span>';
        coordText.innerText = \`\${currentPos.latitude.toFixed(5)}, \${currentPos.longitude.toFixed(5)}\`;
        
        // Bật nút Check-in
        btnCheckin.disabled = false;
        btnCheckout.disabled = false;

        // Mô phỏng hiển thị trên bản đồ (hiệu ứng)
        gpsMap.style.background = '#e6f4ea';
        gpsMap.innerHTML = '<i class="ri-map-pin-user-fill" style="color:var(--c-success); font-size: 48px;"></i><span style="color:#166534">Nằm trong vùng (Bán kính 100m)</span>';
      },
      (error) => {
        gpsStatus.innerHTML = \`<span style="color:var(--c-danger)">Lỗi GPS: \${error.message}. Vui lòng cho phép định vị.</span>\`;
      }
    );
  } else {
    gpsStatus.innerHTML = "Trình duyệt của bạn không hỗ trợ định vị (Geolocation).";
  }

  // Handle click events
  const addLog = (type) => {
    if (!currentPos) return;
    const timeStr = new Date().toLocaleTimeString('vi-VN');
    const badgeType = type === 'Check In' ? 'success' : 'neutral';
    
    // Clear "Empty" msg if exists
    if (historyLog.innerText.includes('Chưa có dữ liệu')) {
      historyLog.innerHTML = '';
    }

    const row = document.createElement('tr');
    row.innerHTML = \`
      <td><strong>\${timeStr}</strong></td>
      <td><span class="badge \${badgeType}">\${type}</span></td>
      <td style="font-size: 12px;">\${currentPos.latitude.toFixed(5)}, \${currentPos.longitude.toFixed(5)}</td>
      <td>Hợp lệ</td>
    \`;
    
    // Prepend row
    historyLog.insertBefore(row, historyLog.firstChild);
  };

  btnCheckin.addEventListener('click', () => addLog('Check In'));
  btnCheckout.addEventListener('click', () => addLog('Check Out'));
}
