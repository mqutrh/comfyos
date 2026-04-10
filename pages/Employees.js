function renderEmployees(container) {
  container.innerHTML = `
    <div class="animate-fade-in">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Danh sách Nhân viên</h3>
          <div>
            <button class="btn btn-outline"><i class="ri-filter-3-line"></i> Lọc</button>
            <button class="btn btn-primary"><i class="ri-user-add-line"></i> Thêm mới</button>
          </div>
        </div>
        
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nhân viên</th>
                <th>Thông tin liên hệ</th>
                <th>Phòng ban</th>
                <th>Loại HĐ</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${mockEmployees.map(emp => `
                <tr>
                  <td>
                    <div class="emp-cell">
                      <div class="emp-avatar">${emp.name.charAt(0)}</div>
                      <div class="emp-details">
                        <span class="emp-name">${emp.name}</span>
                        <span class="emp-code">${emp.id} - ${emp.role}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div class="emp-details">
                      <span style="font-size: 13px; color: var(--c-text-muted)"><i class="ri-phone-line"></i> ${emp.phone}</span>
                      <span style="font-size: 13px; color: var(--c-text-muted)"><i class="ri-mail-line"></i> ${emp.email}</span>
                    </div>
                  </td>
                  <td>${emp.department}</td>
                  <td><span class="badge ${emp.type === 'Chính thức' ? 'success' : 'warning'}">${emp.type}</span></td>
                  <td><span class="badge neutral">${emp.status}</span></td>
                  <td>
                    <button class="btn btn-outline btn-icon" style="border:none"><i class="ri-edit-line"></i></button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}
