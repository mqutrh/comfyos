function renderCulture(container) {
  // Mock Data cho Culture
  const sopLibrary = [
    { title: "SOP Vận hành Máy pha Espresso", category: "Pha chế", author: "Cửa hàng trưởng", duration: "12 mins" },
    { title: "Kỹ năng Up-selling cho Khách chờ", category: "Phục vụ", author: "P. Đào tạo", duration: "8 mins" },
    { title: "Quy trình vệ sinh Quầy Bar cuối ca", category: "Chung", author: "Quản lý Vận hành", duration: "15 mins" }
  ];

  const hoiHaiMaPosts = [
    { 
      author: "Lê Văn C", role: "Phục vụ", 
      content: "Sáng nay có chú khách quen bị ho do thời tiết chuyển lạnh, em đã chủ động pha thêm một ít nước ấm mật ong thay vì nước lọc thông thường. Chú uống xong có khen quán chu đáo ạ!",
      points: 2, comments: 1, likes: 5
    },
    { 
      author: "Nguyễn Văn A", role: "Pha chế", 
      content: "Ca chiều thứ 6 khách đông nhưng em đã điều phối mượt mà không để bill nào quá 7 phút. Nâng cao chất lượng dịch vụ 'Quality Time'!",
      points: 1, comments: 3, likes: 8
    }
  ];

  container.innerHTML = `
    <div class="animate-fade-in dashboard-grid" style="align-items: start;">
      
      <!-- Thư viện SOP -->
      <div class="card" style="grid-column: span 5; position: sticky; top: 20px;">
        <div class="card-header">
          <h3 class="card-title"><i class="ri-book-read-line" style="color:var(--c-caramel)"></i> Thư viện SOP</h3>
          <button class="btn btn-outline btn-icon" style="border:none;"><i class="ri-add-line"></i></button>
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${sopLibrary.map(sop => `
            <div style="padding: 16px; border-radius: 8px; border: 1px solid var(--c-bg-app); cursor:pointer; transition: 0.2s;" class="hover-lift">
              <div style="display:flex; justify-content:space-between; margin-bottom: 8px;">
                <span class="badge neutral">${sop.category}</span>
                <span style="font-size:12px; color:var(--c-text-muted)"><i class="ri-time-line"></i> ${sop.duration}</span>
              </div>
              <h4 style="font-size: 15px; color: var(--c-dark-roast); margin-bottom: 4px;">${sop.title}</h4>
              <p style="font-size: 12px; margin:0;"><i class="ri-user-star-line"></i> Tác giả: ${sop.author}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Góc Hồi Hải Mã -->
      <div class="card" style="grid-column: span 7;">
        <div class="card-header">
          <h3 class="card-title"><i class="ri-sparkling-2-line" style="color:var(--c-warning)"></i> Góc Hồi Hải Mã</h3>
          <button class="btn btn-primary"><i class="ri-edit-2-line"></i> Ghi nhận khoảnh khắc</button>
        </div>
        
        <p style="font-size: 14px; margin-bottom: 24px;">Không gian vinh danh những cá nhân xuất sắc mang lại dịch vụ tuyệt vời. Mỗi "Điểm tinh tế" được ghi nhận từ Leader sẽ cộng dồn thành tiền mặt vào lương cuối tháng!</p>
        
        <div style="display: flex; flex-direction: column; gap: 20px;">
          ${hoiHaiMaPosts.map(post => `
            <div style="padding: 20px; background: var(--c-bg-app); border-radius: 12px;">
              <div class="emp-cell" style="margin-bottom: 12px;">
                <div class="emp-avatar">${post.author.charAt(0)}</div>
                <div class="emp-details" style="flex:1;">
                  <span class="emp-name">${post.author}</span>
                  <span class="emp-code">${post.role}</span>
                </div>
                <!-- Duyệt điểm badge -->
                <div class="badge success"><i class="ri-vip-diamond-line" style="margin-right:4px;"></i> +${post.points} Điểm TT</div>
              </div>
              
              <div style="color: var(--c-dark-roast); font-size: 15px; line-height: 1.6; padding: 12px 0;">
                "${post.content}"
              </div>
              
              <div style="display: flex; gap: 16px; margin-top: 12px; padding-top: 16px; border-top: 1px solid rgba(0,0,0,0.05);">
                <button style="background:transparent; border:none; cursor:pointer; color:var(--c-text-muted); font-size:14px; display:flex; align-items:center; gap:4px">
                  <i class="ri-heart-3-line"></i> ${post.likes} Thích
                </button>
                <button style="background:transparent; border:none; cursor:pointer; color:var(--c-text-muted); font-size:14px; display:flex; align-items:center; gap:4px">
                  <i class="ri-chat-3-line"></i> ${post.comments} Bình luận
                </button>
              </div>
            </div>
          `).join('')}
        </div>
        
      </div>
    </div>
  `;
}
