function renderSidebar(currentPath, navigateCallback) {
  const sidebar = document.getElementById('sidebar');
  if(!sidebar) return;

  const navItems = [
    { id: 'dashboard', icon: 'ri-dashboard-line', label: 'Tổng quan' },
    { id: 'employees', icon: 'ri-group-line', label: 'Nhân sự (HR Core)' },
    { id: 'checkin', icon: 'ri-map-pin-line', label: 'Chấm công (GPS)' },
    { id: 'payroll', icon: 'ri-money-dollar-circle-line', label: 'Tính lương C&B' },
    { id: 'culture', icon: 'ri-heart-3-line', label: 'Đào tạo & Hồi hải mã' },
    { id: 'operations', icon: 'ri-tools-line', label: 'Vận hành & Tài chính' }
  ];

  sidebar.innerHTML = `
    <div class="logo-area">
      <i class="ri-cup-line" style="font-size: 28px; color: var(--c-caramel);"></i>
      <h2>Comfy OS</h2>
    </div>
    <div class="sidebar-nav">
      ${navItems.map(item => `
        <a href="#${item.id}" class="nav-item ${currentPath === item.id ? 'active' : ''}" data-id="${item.id}">
          <i class="${item.icon}"></i>
          <span>${item.label}</span>
        </a>
      `).join('')}
    </div>
  `;

  // Attach listeners
  const links = sidebar.querySelectorAll('.nav-item');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.getAttribute('data-id');
      navigateCallback(id);
    });
  });
}
