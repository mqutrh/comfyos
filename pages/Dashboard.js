function renderDashboard(container) {
  // Lọc sinh nhật trong tháng 4
  const upcomingBirthdays = mockEmployees.filter(emp => emp.dob.includes('-04-'));
  
  // Tổng nhân sự
  const totalEmp = mockEmployees.length;

  container.innerHTML = `
    <div class="animate-fade-in">
      <div class="dashboard-grid">
        
        <!-- Metrics Cards -->
        <div class="card hover-lift" style="grid-column: span 4;">
          <div class="stat-card">
            <div class="stat-icon"><i class="ri-group-fill"></i></div>
            <div class="stat-info">
              <h4>Tổng Nhân Sự</h4>
              <div class="stat-value">${totalEmp}</div>
            </div>
          </div>
        </div>
        
        <div class="card hover-lift" style="grid-column: span 4;">
          <div class="stat-card">
            <div class="stat-icon" style="color: var(--c-warning);"><i class="ri-file-warning-line"></i></div>
            <div class="stat-info">
              <h4>HĐ sắp hết hạn</h4>
              <div class="stat-value">${contractAlerts.length}</div>
            </div>
          </div>
        </div>
        
        <div class="card hover-lift" style="grid-column: span 4;">
          <div class="stat-card">
            <div class="stat-icon" style="color: var(--c-success);"><i class="ri-check-double-line"></i></div>
            <div class="stat-info">
              <h4>Onboarding</h4>
              <div class="stat-value">1 <span style="font-size:14px;color:var(--c-text-muted)">đang chờ</span></div>
            </div>
          </div>
        </div>

        <!-- Alerts & Birthdays -->
        <div class="card" style="grid-column: span 6;">
          <div class="card-header">
            <h3 class="card-title"><i class="ri-cake-2-line" style="color:var(--c-warning)"></i> Sinh nhật tháng này</h3>
          </div>
          <div class="table-container">
            <table class="data-table">
              <tbody>
                ${upcomingBirthdays.map(emp => `
                  <tr>
                    <td>
                      <div class="emp-cell">
                        <div class="emp-avatar">${emp.name.charAt(0)}</div>
                        <div class="emp-details">
                          <span class="emp-name">${emp.name}</span>
                          <span class="emp-code">${emp.role} - ${emp.department}</span>
                        </div>
                      </div>
                    </td>
                    <td>${emp.dob}</td>
                    <td style="text-align: right;"><button class="btn btn-outline btn-icon"><i class="ri-gift-line"></i></button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Contracts -->
        <div class="card" style="grid-column: span 6;">
          <div class="card-header">
            <h3 class="card-title"><i class="ri-file-list-3-line" style="color:var(--c-danger)"></i> Cảnh báo Hợp đồng (Pháp lý)</h3>
          </div>
          <div class="table-container">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Nhân sự (Mã)</th>
                  <th>Hạn HĐ</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                ${contractAlerts.map(alert => `
                  <tr>
                    <td>${alert.empId}</td>
                    <td>${alert.expiryDate}</td>
                    <td><span class="badge ${alert.daysLeft <= 30 ? 'danger' : 'warning'}">Còn ${alert.daysLeft} ngày</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div style="margin-top: 16px; font-size: 13px; color: var(--c-text-muted);">
              * Tham chiếu: Khoản 1, Điều 20 Bộ Luật LĐ 2019 (HĐLĐ xác định thời hạn). Hệ thống nhắc trước 30 ngày.
            </div>
          </div>
        </div>

      </div>
    </div>
  `;
}
