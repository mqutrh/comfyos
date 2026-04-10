class App {
  constructor() {
    this.currentView = window.location.hash.replace('#', '') || 'dashboard';
    this.viewContainer = document.getElementById('view-container');
    this.pageTitle = document.getElementById('page-title');
    
    // Khởi tạo
    this.init();
  }

  init() {
    this.initRouter();
    this.renderLayout();
    this.renderCurrentView();
  }

  initRouter() {
    window.addEventListener('hashchange', () => {
      this.currentView = window.location.hash.replace('#', '') || 'dashboard';
      this.renderLayout();
      this.renderCurrentView();
    });
  }

  navigate(route) {
    window.location.hash = route;
  }

  renderLayout() {
    renderSidebar(this.currentView, this.navigate.bind(this));
  }

  renderCurrentView() {
    // Clear container
    this.viewContainer.innerHTML = '';
    
    switch(this.currentView) {
      case 'dashboard':
        this.pageTitle.textContent = 'Trang Chủ / Tổng quan';
        renderDashboard(this.viewContainer);
        break;
      case 'employees':
        this.pageTitle.textContent = 'Hồ sơ Nhân sự (HR Core)';
        renderEmployees(this.viewContainer);
        break;
      case 'checkin':
        this.pageTitle.textContent = 'Chấm công (GPS) & C&B';
        renderCheckin(this.viewContainer);
        break;
      case 'payroll':
        this.pageTitle.textContent = 'Bảng lương chi tiết (C&B Tâm điểm)';
        renderPayroll(this.viewContainer);
        break;
      case 'culture':
        this.pageTitle.textContent = 'Đào tạo (L&D) & Hồi hải mã';
        renderCulture(this.viewContainer);
        break;
      case 'operations':
        this.pageTitle.textContent = 'Quản lý Vận hành & Chứng từ';
        renderOperations(this.viewContainer);
        break;
      default:
        this.pageTitle.textContent = 'Đang phát triển...';
        this.viewContainer.innerHTML = `
          <div style="padding: 40px; text-align: center; color: var(--c-text-muted);">
            <i class="ri-tools-line" style="font-size: 48px; margin-bottom: 16px; display: block;"></i>
            <h3>Tính năng đang được thiết kế</h3>
            <p>Phase này ưu tiên hoàn thiện Core HR và Chấm công bằng GPS trước nhé!</p>
          </div>
        `;
    }
  }
}

// Khởi chạy App sau khi DOM load
document.addEventListener('DOMContentLoaded', () => {
  new App();
});
