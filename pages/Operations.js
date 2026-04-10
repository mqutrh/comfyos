function renderOperations(container) {
  // Mock Data cho Operations
  const assets = [
    { id: 'MC-ESP-01', name: 'Máy pha Espresso Nuova Simonelli', branch: 'Chi nhánh 1', lastMaintain: '2026-01-15', nextMaintain: '2026-04-15', status: 'Cần bảo trì' },
    { id: 'MX-01', name: 'Máy xay cà phê Fiorenzato', branch: 'Chi nhánh 1', lastMaintain: '2026-02-20', nextMaintain: '2026-05-20', status: 'Tốt' },
    { id: 'LO-02', name: 'Lò nướng bánh Unox', branch: 'Chi nhánh 2', lastMaintain: '2026-03-01', nextMaintain: '2026-06-01', status: 'Tốt' }
  ];

  const expenses = [
    { id: 'CF-001', requestor: 'Lê Văn C', role: 'Phục vụ', item: 'Mua đá viên khẩn cấp do tủ đá hỏng', amount: 150000, date: '2026-04-10', state: 'Chờ duyệt' },
    { id: 'CF-002', requestor: 'Phạm Thị D', role: 'Cửa hàng trưởng', item: 'Thanh toán tiền điện T3', amount: 4500000, date: '2026-04-05', state: 'Đã duyệt' }
  ];

  const formatVND = (num) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);

  container.innerHTML = `
    <div class="animate-fade-in dashboard-grid" style="align-items: start;">
      
      <!-- Quy trình Tạm ứng -->
      <div class="card" style="grid-column: span 12;">
        <div class="card-header">
          <h3 class="card-title"><i class="ri-wallet-3-line" style="color:var(--c-success)"></i> Quản lý Chừng từ & Tạm ứng</h3>
          <button class="btn btn-primary"><i class="ri-receipt-line"></i> Tạo đề xuất Tạm ứng/Hoàn ứng</button>
        </div>
        
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã ĐX</th>
                <th>Người đề xuất</th>
                <th>Lý do</th>
                <th>Số tiền</th>
                <th>Hình ảnh HĐ</th>
                <th>Trạng thái</th>
                <th>Thao tác (Quản lý)</th>
              </tr>
            </thead>
            <tbody>
              ${expenses.map(exp => `
                <tr>
                  <td>${exp.id}</td>
                  <td>
                    <div style="font-weight:500;">${exp.requestor}</div>
                    <div style="font-size:12px; color:var(--c-text-muted)">${exp.role}</div>
                  </td>
                  <td>${exp.item}</td>
                  <td style="font-weight:600;">${formatVND(exp.amount)}</td>
                  <td><button class="btn btn-outline" style="padding:4px 8px; font-size:12px;"><i class="ri-image-line"></i> Xem HĐ</button></td>
                  <td><span class="badge ${exp.state === 'Đã duyệt' ? 'success' : 'warning'}">${exp.state}</span></td>
                  <td>
                    ${exp.state === 'Chờ duyệt' 
                      ? `<button class="btn btn-primary" style="padding:6px 12px; font-size:12px;">Duyệt</button> <button class="btn btn-outline" style="padding:6px 12px; font-size:12px; color:var(--c-danger); border-color:var(--c-danger)">Từ chối</button>` 
                      : `<i class="ri-checkbox-circle-fill" style="color:var(--c-success); font-size:20px;"></i>` }
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Quản lý Tài sản -->
      <div class="card" style="grid-column: span 12;">
        <div class="card-header">
          <h3 class="card-title"><i class="ri-tools-line" style="color:var(--c-danger)"></i> Quản lý Tài sản - Vận hành</h3>
          <div class="badge warning" style="font-size: 14px;"><i class="ri-alert-line"></i> Có 1 tài sản tới hạn bảo trì 3 tháng</div>
        </div>
        
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã TS</th>
                <th>Tên máy móc / Trang thiết bị</th>
                <th>Vị trí</th>
                <th>Lần bảo dưỡng gần nhất</th>
                <th>Hạn bảo dưỡng tiếp theo</th>
                <th>Tình trạng</th>
              </tr>
            </thead>
            <tbody>
              ${assets.map(a => `
                <tr style="${a.status === 'Cần bảo trì' ? 'background: #fff5f5;' : ''}">
                  <td><span class="badge neutral">${a.id}</span></td>
                  <td style="font-weight:500; color:var(--c-dark-roast)">${a.name}</td>
                  <td>${a.branch}</td>
                  <td>${a.lastMaintain}</td>
                  <td style="${a.status === 'Cần bảo trì' ? 'color:var(--c-danger); font-weight:600;' : ''}">${a.nextMaintain}</td>
                  <td><span class="badge ${a.status === 'Tốt' ? 'success' : 'danger'}">${a.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  `;
}
