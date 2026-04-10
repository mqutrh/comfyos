const mockEmployees = [
  {
    id: 'NV001',
    name: 'Nguyễn Văn A',
    phone: '0901234567',
    email: 'nva@comfy.vn',
    dob: '1998-05-15',
    role: 'Pha chế',
    department: 'Chi nhánh 1',
    status: 'Đang làm',
    joinDate: '2023-01-10',
    type: 'Chính thức'
  },
  {
    id: 'NV002',
    name: 'Trần Thị B',
    phone: '0901234568',
    email: 'ttb@comfy.vn',
    dob: '2000-11-20',
    role: 'Thu ngân',
    department: 'Chi nhánh 1',
    status: 'Đang làm',
    joinDate: '2023-06-15',
    type: 'Chính thức'
  },
  {
    id: 'NV003',
    name: 'Lê Văn C',
    phone: '0901234569',
    email: 'lvc@comfy.vn',
    dob: '2002-04-10', // Sinh nhật tháng 4 (tháng hiện tại 04/2026)
    role: 'Phục vụ',
    department: 'Chi nhánh 2',
    status: 'Đang làm',
    joinDate: '2024-03-01',
    type: 'Thử việc'
  },
  {
    id: 'NV004',
    name: 'Phạm Thị D',
    phone: '0901234570',
    email: 'ptd@comfy.vn',
    dob: '1995-12-05',
    role: 'Cửa hàng trưởng',
    department: 'Chi nhánh 2',
    status: 'Đang làm',
    joinDate: '2022-09-01',
    type: 'Chính thức'
  }
];

export const onboardingChecklist = [
  { empId: 'NV003', task: 'Ký HĐ thử việc', status: true },
  { empId: 'NV003', task: 'Nhận đồng phục', status: true },
  { empId: 'NV003', task: 'Đào tạo văn hóa "Hồi hải mã"', status: false },
  { empId: 'NV003', task: 'Kiểm tra SOP pha chế/phục vụ', status: false }
];

export const contractAlerts = [
  { empId: 'NV001', type: 'HĐLĐ xác định thời hạn', expiryDate: '2026-05-10', daysLeft: 30 },
  { empId: 'NV002', type: 'HĐLĐ xác định thời hạn', expiryDate: '2026-06-15', daysLeft: 66 }
];
