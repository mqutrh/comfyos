function renderPayroll(container) {
  // Lấy danh sách nhân viên từ mockEmployees (do dùng chung global scope)
  const salaryData = mockEmployees.map(emp => {
    // Mock base salary
    const baseObj = { 'Pha chế': 6000000, 'Thu ngân': 5500000, 'Phục vụ': 5000000, 'Cửa hàng trưởng': 9000000 };
    const base = baseObj[emp.role] || 5000000;
    
    // Giả lập số giờ làm
    const hours = Math.floor(Math.random() * (220 - 180 + 1) + 180); 
    const holidayHours = Math.floor(Math.random() * 8); 
    
    // Logic tính lương (Điều 98 BLLĐ)
    const hourlyRate = base / 208;
    const normalSalary = hours * hourlyRate;
    const extraSalary = holidayHours * hourlyRate * 3; // Lễ/Tết 300%
    
    // Phụ cấp & Hồi hải mã point
    const allowance = 500000;
    const hhmBonus = (Math.floor(Math.random() * 10)) * 50000; // 50k/điểm tinh tế
    
    const total = normalSalary + extraSalary + allowance + hhmBonus;

    return { 
      ...emp, 
      base, 
      hours, 
      holidayHours, 
      normalSalary, 
      extraSalary, 
      allowance, 
      hhmBonus, 
      total 
    };
  });

  const formatVND = (num) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);

  container.innerHTML = `
    <div class="animate-fade-in">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Bảng lương chi tiết (Tháng này)</h3>
          <div>
            <button class="btn btn-outline"><i class="ri-download-line"></i> Xuất Excel</button>
            <button class="btn btn-primary"><i class="ri-check-double-line"></i> Chốt lương & Gửi Phiếu</button>
          </div>
        </div>
        
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nhân viên</th>
                <th>Giờ công chuẩn</th>
                <th>Làm thêm (Lễ 300%)</th>
                <th>Phụ cấp & Thưởng HHM</th>
                <th>Tổng nhận (Gross)</th>
                <th>Kỳ lương</th>
              </tr>
            </thead>
            <tbody>
              ${salaryData.map(s => `
                <tr>
                  <td>
                    <div class="emp-cell">
                      <div class="emp-avatar">${s.name.charAt(0)}</div>
                      <div class="emp-details">
                        <span class="emp-name">${s.name}</span>
                        <span class="emp-code">Lương CB: ${formatVND(s.base)} / ${s.type}</span>
                      </div>
                    </div>
                  </td>
                  <td>${s.hours} giờ <br><small style="color:var(--c-text-muted)">(${formatVND(s.normalSalary)})</small></td>
                  <td>${s.holidayHours} giờ <br><small style="color:var(--c-warning)">(${formatVND(s.extraSalary)})</small></td>
                  <td>${formatVND(s.allowance + s.hhmBonus)} <br><small style="color:var(--c-success)">+${s.hhmBonus/50000} Điểm TT</small></td>
                  <td><strong style="color:var(--c-dark-roast)">${formatVND(s.total)}</strong></td>
                  <td>Tháng 04/2026</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
        
        <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--c-bg-app); color: var(--c-text-muted); font-size: 13px;">
          * Tuân thủ Nghị định 145/2020/NĐ-CP về Tiền lương và Điều 98 về Thù lao làm thêm giờ. Quản trị viên lưu ý công thức: (Lương/208)*Số giờ.
        </div>
      </div>
    </div>
  `;
}
