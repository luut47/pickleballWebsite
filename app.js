// ===== PICKLEHUB - Hệ thống Quản lý Sân Pickleball =====
// Implementation based on OOAD Analysis & Design Document

// ==================== ENTITY CLASSES (BCE Pattern) ====================

class Account {
    constructor(id, username, password, role, isActive = true) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.role = role; // 'admin', 'employee', 'customer'
        this.isActive = isActive;
        this.createdAt = new Date().toISOString();
    }
}

class Customer {
    constructor(id, name, phone, email, accountId) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.email = email;
        this.accountId = accountId;
        this.createdAt = new Date().toISOString();
    }
}

class Employee {
    constructor(id, code, name, phone, email, position, accountId) {
        this.id = id;
        this.code = code;
        this.name = name;
        this.phone = phone;
        this.email = email;
        this.position = position;
        this.accountId = accountId;
        this.isActive = true;
        this.createdAt = new Date().toISOString();
    }
}

class Court {
    constructor(id, name, type, status = 'available', pricePerHour = 150000) {
        this.id = id;
        this.name = name;
        this.type = type; // 'indoor', 'outdoor'
        this.status = status; // 'available', 'maintenance', 'booked'
        this.pricePerHour = pricePerHour;
        this.description = '';
    }
}

class Booking {
    constructor(id, courtId, customerId, date, timeSlot, status = 'pending') {
        this.id = id;
        this.courtId = courtId;
        this.customerId = customerId;
        this.date = date;
        this.timeSlot = timeSlot;
        this.status = status; // 'pending', 'confirmed', 'cancelled', 'completed'
        this.totalAmount = 0;
        this.services = [];
        this.createdAt = new Date().toISOString();
    }
}

class Payment {
    constructor(id, bookingId, amount, method, status = 'pending') {
        this.id = id;
        this.bookingId = bookingId;
        this.amount = amount;
        this.method = method; // 'cash', 'transfer', 'ewallet'
        this.status = status; // 'pending', 'completed', 'refunded'
        this.createdAt = new Date().toISOString();
    }
}

class Service {
    constructor(id, name, price, category, description = '') {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category; // 'drink', 'equipment', 'coaching'
        this.description = description;
        this.isActive = true;
        this.promotion = null;
    }
}

class Equipment {
    constructor(id, name, quantity, condition, category) {
        this.id = id;
        this.name = name;
        this.quantity = quantity;
        this.condition = condition; // 'good', 'worn', 'broken'
        this.category = category;
    }
}

class Shift {
    constructor(id, employeeId, date, shiftType, startTime, endTime) {
        this.id = id;
        this.employeeId = employeeId;
        this.date = date;
        this.shiftType = shiftType; // 'morning', 'afternoon', 'evening'
        this.startTime = startTime;
        this.endTime = endTime;
    }
}

class MaintenanceRequest {
    constructor(id, courtId, description, status = 'pending') {
        this.id = id;
        this.courtId = courtId;
        this.description = description;
        this.status = status; // 'pending', 'in_progress', 'completed'
        this.createdAt = new Date().toISOString();
    }
}

// ==================== DATA STORE ====================

const DataStore = {
    accounts: [],
    customers: [],
    employees: [],
    courts: [],
    bookings: [],
    payments: [],
    services: [],
    equipment: [],
    shifts: [],
    maintenance: [],

    init() {
        // Default accounts
        this.accounts = [
            new Account('ACC001', 'admin', 'admin123', 'admin'),
            new Account('ACC002', 'nhanvien1', 'nv123', 'employee'),
            new Account('ACC003', 'nhanvien2', 'nv123', 'employee'),
            new Account('ACC004', 'khachhang1', 'kh123', 'customer'),
            new Account('ACC005', 'khachhang2', 'kh123', 'customer'),
        ];

        this.customers = [
            new Customer('CUS001', 'Bùi Văn Hân', '0901234567', 'an.nguyen@email.com', 'ACC004'),
            new Customer('CUS002', 'Nguyễn Trọng Hà', '0912345678', 'binh.tran@email.com', 'ACC005'),
            new Customer('CUS003', 'Lưu Minh Thắng', '0923456789', 'cuong.le@email.com', null),
            new Customer('CUS004', 'Hân Bùi Văn', '0934567890', 'duc.pham@email.com', null),
            new Customer('CUS005', 'Hà Trọng Nguyễn', '0945678901', 'em.hoang@email.com', null),
        ];

        this.employees = [
            new Employee('EMP001', 'NV001', 'Lưu Minh Thắng', '0911111111', 'phong.le@email.com', 'Nhân viên sân', 'ACC002'),
            new Employee('EMP002', 'NV002', 'Thắng Minh Lưu', '0922222222', 'quan.tran@email.com', 'Nhân viên sân', 'ACC003'),
            new Employee('EMP003', 'NV003', 'Minh Thắng Lưu', '0933333333', 'huong.ngo@email.com', 'Thu ngân', null),
            new Employee('EMP004', 'NV004', 'Thắng Lưu Minh', '0944444444', 'tung.do@email.com', 'Nhân viên sân', null),
        ];

        this.courts = [
            new Court('CT001', 'Sân A1', 'indoor', 'available', 200000),
            new Court('CT002', 'Sân A2', 'indoor', 'available', 200000),
            new Court('CT003', 'Sân A3', 'indoor', 'maintenance', 200000),
            new Court('CT004', 'Sân B1', 'outdoor', 'available', 150000),
            new Court('CT005', 'Sân B2', 'outdoor', 'available', 150000),
            new Court('CT006', 'Sân B3', 'outdoor', 'available', 150000),
        ];

        // Generate some bookings
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];

        this.bookings = [
            (() => { const b = new Booking('BK001', 'CT001', 'CUS001', todayStr, '07:00 - 08:00', 'confirmed'); b.totalAmount = 200000; return b; })(),
            (() => { const b = new Booking('BK002', 'CT002', 'CUS002', todayStr, '08:00 - 09:00', 'confirmed'); b.totalAmount = 200000; return b; })(),
            (() => { const b = new Booking('BK003', 'CT004', 'CUS003', todayStr, '17:00 - 18:00', 'confirmed'); b.totalAmount = 150000; return b; })(),
            (() => { const b = new Booking('BK004', 'CT001', 'CUS001', todayStr, '18:00 - 19:00', 'pending'); b.totalAmount = 200000; return b; })(),
            (() => { const b = new Booking('BK005', 'CT005', 'CUS004', tomorrowStr, '09:00 - 10:00', 'confirmed'); b.totalAmount = 150000; return b; })(),
            (() => { const b = new Booking('BK006', 'CT002', 'CUS005', tomorrowStr, '16:00 - 17:00', 'pending'); b.totalAmount = 200000; return b; })(),
            (() => { const b = new Booking('BK007', 'CT006', 'CUS002', todayStr, '19:00 - 20:00', 'completed'); b.totalAmount = 150000; return b; })(),
            (() => { const b = new Booking('BK008', 'CT001', 'CUS003', todayStr, '09:00 - 10:00', 'completed'); b.totalAmount = 200000; return b; })(),
        ];

        this.payments = [
            new Payment('PAY001', 'BK001', 200000, 'transfer', 'completed'),
            new Payment('PAY002', 'BK002', 200000, 'cash', 'completed'),
            new Payment('PAY003', 'BK003', 150000, 'ewallet', 'completed'),
            new Payment('PAY004', 'BK007', 150000, 'cash', 'completed'),
            new Payment('PAY005', 'BK008', 200000, 'transfer', 'completed'),
        ];

        this.services = [
            new Service('SV001', 'Nước suối', 10000, 'drink', 'Chai 500ml'),
            new Service('SV002', 'Nước ngọt', 15000, 'drink', 'Lon 330ml'),
            new Service('SV003', 'Trà đá', 8000, 'drink', 'Ly 400ml'),
            new Service('SV004', 'Nước tăng lực', 20000, 'drink', 'Lon 250ml'),
            new Service('SV005', 'Thuê vợt', 30000, 'equipment', 'Vợt Pickleball tiêu chuẩn'),
            new Service('SV006', 'Thuê bóng (hộp 3)', 20000, 'equipment', 'Bóng Pickleball chất lượng'),
            new Service('SV007', 'Huấn luyện viên', 200000, 'coaching', 'HLV cơ bản 1 giờ'),
            new Service('SV008', 'Khăn lạnh', 5000, 'equipment', 'Khăn mát'),
        ];

        this.equipment = [
            new Equipment('EQ001', 'Vợt Pickleball', 30, 'good', 'Vợt'),
            new Equipment('EQ002', 'Bóng Pickleball', 100, 'good', 'Bóng'),
            new Equipment('EQ003', 'Lưới sân', 8, 'good', 'Lưới'),
            new Equipment('EQ004', 'Khăn lạnh', 50, 'good', 'Phụ kiện'),
            new Equipment('EQ005', 'Vợt (cũ)', 10, 'worn', 'Vợt'),
            new Equipment('EQ006', 'Bóng (hỏng)', 20, 'broken', 'Bóng'),
        ];

        // Generate shifts for current week
        const monday = new Date(today);
        monday.setDate(today.getDate() - today.getDay() + 1);

        for (let i = 0; i < 7; i++) {
            const d = new Date(monday);
            d.setDate(monday.getDate() + i);
            const ds = d.toISOString().split('T')[0];

            this.shifts.push(new Shift(`SH${String(this.shifts.length + 1).padStart(3, '0')}`, 'EMP001', ds, 'morning', '06:00', '12:00'));
            this.shifts.push(new Shift(`SH${String(this.shifts.length + 1).padStart(3, '0')}`, 'EMP002', ds, 'afternoon', '12:00', '18:00'));
            if (i < 5) {
                this.shifts.push(new Shift(`SH${String(this.shifts.length + 1).padStart(3, '0')}`, 'EMP003', ds, 'evening', '18:00', '22:00'));
            }
            if (i % 2 === 0) {
                this.shifts.push(new Shift(`SH${String(this.shifts.length + 1).padStart(3, '0')}`, 'EMP004', ds, 'evening', '18:00', '22:00'));
            }
        }

        this.maintenance = [
            (() => { const m = new MaintenanceRequest('MT001', 'CT003', 'Sửa chữa mặt sân bị hư hỏng, thay thế lưới mới'); m.status = 'in_progress'; return m; })(),
            new MaintenanceRequest('MT002', 'CT001', 'Kiểm tra định kỳ hệ thống đèn chiếu sáng'),
        ];
    },

    getCourtById(id) { return this.courts.find(c => c.id === id); },
    getCustomerById(id) { return this.customers.find(c => c.id === id); },
    getCustomerByAccountId(accId) { return this.customers.find(c => c.accountId === accId); },
    getEmployeeById(id) { return this.employees.find(e => e.id === id); },
    getEmployeeByAccountId(accId) { return this.employees.find(e => e.accountId === accId); },
    getBookingsByCustomerId(cusId) { return this.bookings.filter(b => b.customerId === cusId); },
    getBookingsByDate(date) { return this.bookings.filter(b => b.date === date); },
    getPaymentByBookingId(bkId) { return this.payments.find(p => p.bookingId === bkId); },
    getShiftsByDate(date) { return this.shifts.filter(s => s.date === date); },
    getShiftsByEmployee(empId) { return this.shifts.filter(s => s.employeeId === empId); },

    generateId(prefix) {
        const count = Math.floor(Math.random() * 9000) + 1000;
        return `${prefix}${count}`;
    }
};

// ==================== APP STATE ====================

let currentUser = null;
let currentView = 'dashboard';

// ==================== CONTROLLERS (BCE Pattern) ====================

// --- AuthController ---
const AuthController = {
    login(username, password) {
        const account = DataStore.accounts.find(a => a.username === username && a.password === password && a.isActive);
        if (!account) return { success: false, message: 'Tên đăng nhập hoặc mật khẩu không đúng!' };

        let profile = null;
        if (account.role === 'admin') {
            profile = { name: 'Nguyễn Trọng Hà', role: 'Quản lý' };
        } else if (account.role === 'employee') {
            profile = DataStore.getEmployeeByAccountId(account.id);
        } else {
            profile = DataStore.getCustomerByAccountId(account.id);
        }

        return { success: true, account, profile };
    },

    register(name, phone, email, username, password) {
        if (DataStore.accounts.find(a => a.username === username)) {
            return { success: false, message: 'Tên đăng nhập đã tồn tại!' };
        }

        const accId = DataStore.generateId('ACC');
        const cusId = DataStore.generateId('CUS');

        const account = new Account(accId, username, password, 'customer');
        const customer = new Customer(cusId, name, phone, email, accId);

        DataStore.accounts.push(account);
        DataStore.customers.push(customer);

        return { success: true, message: 'Đăng ký thành công!' };
    }
};

// --- BookingController ---
const BookingController = {
    getAvailableSlots(date, courtType = 'all') {
        let courts = DataStore.courts;
        if (courtType !== 'all') {
            courts = courts.filter(c => c.type === courtType);
        }

        const timeSlots = [
            '06:00 - 07:00', '07:00 - 08:00', '08:00 - 09:00', '09:00 - 10:00',
            '10:00 - 11:00', '11:00 - 12:00', '12:00 - 13:00', '13:00 - 14:00',
            '14:00 - 15:00', '15:00 - 16:00', '16:00 - 17:00', '17:00 - 18:00',
            '18:00 - 19:00', '19:00 - 20:00', '20:00 - 21:00', '21:00 - 22:00'
        ];

        const bookings = DataStore.getBookingsByDate(date);

        const schedule = timeSlots.map(slot => {
            const courtStatuses = courts.map(court => {
                if (court.status === 'maintenance') return { court, status: 'maintenance' };
                const isBooked = bookings.find(b => b.courtId === court.id && b.timeSlot === slot && b.status !== 'cancelled');
                return { court, status: isBooked ? 'booked' : 'available', booking: isBooked || null };
            });
            return { timeSlot: slot, courts: courtStatuses };
        });

        return { courts, schedule };
    },

    createBooking(courtId, customerId, date, timeSlot) {
        const court = DataStore.getCourtById(courtId);
        if (!court || court.status === 'maintenance') {
            return { success: false, message: 'Sân không khả dụng!' };
        }

        const existing = DataStore.bookings.find(b =>
            b.courtId === courtId && b.date === date && b.timeSlot === timeSlot && b.status !== 'cancelled'
        );
        if (existing) {
            return { success: false, message: 'Khung giờ này đã được đặt!' };
        }

        const bookingId = DataStore.generateId('BK');
        const booking = new Booking(bookingId, courtId, customerId, date, timeSlot, 'pending');
        booking.totalAmount = court.pricePerHour;

        DataStore.bookings.push(booking);
        return { success: true, booking, message: 'Đặt sân thành công!' };
    },

    cancelBooking(bookingId) {
        const booking = DataStore.bookings.find(b => b.id === bookingId);
        if (!booking) return { success: false, message: 'Không tìm thấy lịch đặt!' };
        if (booking.status === 'cancelled') return { success: false, message: 'Lịch đặt đã bị hủy!' };

        booking.status = 'cancelled';
        const payment = DataStore.getPaymentByBookingId(bookingId);
        if (payment) payment.status = 'refunded';

        return { success: true, message: 'Hủy đặt sân thành công!' };
    }
};

// --- PaymentController ---
const PaymentController = {
    processPayment(bookingId, method) {
        const booking = DataStore.bookings.find(b => b.id === bookingId);
        if (!booking) return { success: false, message: 'Không tìm thấy đơn đặt!' };

        const paymentId = DataStore.generateId('PAY');
        const payment = new Payment(paymentId, bookingId, booking.totalAmount, method, 'completed');

        DataStore.payments.push(payment);
        booking.status = 'confirmed';

        return { success: true, payment, message: 'Thanh toán thành công!' };
    }
};

// --- EmployeeController ---
const EmployeeController = {
    addEmployee(code, name, phone, email, position) {
        if (DataStore.employees.find(e => e.code === code)) {
            return { success: false, message: 'Mã nhân viên đã tồn tại!' };
        }

        const empId = DataStore.generateId('EMP');
        const employee = new Employee(empId, code, name, phone, email, position, null);
        DataStore.employees.push(employee);

        return { success: true, employee, message: 'Thêm nhân viên thành công!' };
    },

    deleteEmployee(empId) {
        const emp = DataStore.getEmployeeById(empId);
        if (!emp) return { success: false, message: 'Không tìm thấy nhân viên!' };

        emp.isActive = false;
        if (emp.accountId) {
            const acc = DataStore.accounts.find(a => a.id === emp.accountId);
            if (acc) acc.isActive = false;
        }

        return { success: true, message: 'Đã vô hiệu hóa nhân viên!' };
    },

    updateEmployee(empId, data) {
        const emp = DataStore.getEmployeeById(empId);
        if (!emp) return { success: false, message: 'Không tìm thấy nhân viên!' };

        Object.assign(emp, data);
        return { success: true, message: 'Cập nhật thành công!' };
    }
};

// --- ShiftController ---
const ShiftController = {
    createShift(employeeId, date, shiftType, startTime, endTime) {
        const emp = DataStore.getEmployeeById(employeeId);
        if (!emp) return { success: false, message: 'Nhân viên không tồn tại!' };

        // Check conflict
        const conflict = DataStore.shifts.find(s =>
            s.employeeId === employeeId && s.date === date && s.shiftType === shiftType
        );
        if (conflict) return { success: false, message: 'Nhân viên đã có ca làm trong khung giờ này!' };

        const shiftId = DataStore.generateId('SH');
        const shift = new Shift(shiftId, employeeId, date, shiftType, startTime, endTime);
        DataStore.shifts.push(shift);

        return { success: true, shift, message: 'Tạo ca làm việc thành công!' };
    }
};

// --- PayrollController ---
const PayrollController = {
    calculatePayroll(employeeId, month, year) {
        const shifts = DataStore.shifts.filter(s => {
            const d = new Date(s.date);
            return s.employeeId === employeeId && d.getMonth() + 1 === month && d.getFullYear() === year;
        });

        const rates = { morning: 150000, afternoon: 150000, evening: 180000 };
        let totalSalary = 0;
        shifts.forEach(s => { totalSalary += rates[s.shiftType] || 150000; });

        const bonus = shifts.length >= 20 ? 500000 : (shifts.length >= 15 ? 300000 : 0);

        return {
            employeeId,
            totalShifts: shifts.length,
            baseSalary: totalSalary,
            bonus,
            totalSalary: totalSalary + bonus
        };
    }
};

// ==================== UI HELPERS ====================

function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const icons = { success: 'check_circle', error: 'error', warning: 'warning', info: 'info' };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="material-icons-round">${icons[type]}</span>
        <p>${message}</p>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function openModal(title, bodyHTML) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHTML;
    document.getElementById('modalOverlay').classList.add('show');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('show');
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    input.type = input.type === 'password' ? 'text' : 'password';
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle('show');
    } else {
        sidebar.classList.toggle('collapsed');
    }
}

function toggleNotifications() {
    document.getElementById('notifDropdown').classList.toggle('show');
}

function clearNotifications() {
    document.getElementById('notifBadge').style.display = 'none';
    document.getElementById('notifDropdown').classList.remove('show');
}

// ==================== AUTH UI ====================

function showAuthForm(formId) {
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    document.getElementById(formId).classList.add('active');
}

function handleLogin() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!username || !password) {
        showToast('Vui lòng nhập đầy đủ thông tin!', 'warning');
        return;
    }

    const result = AuthController.login(username, password);
    if (result.success) {
        currentUser = { account: result.account, profile: result.profile };
        showToast('Đăng nhập thành công!', 'success');
        enterApp();
    } else {
        showToast(result.message, 'error');
    }
}

function demoLogin(role) {
    const credentials = {
        admin: { username: 'admin', password: 'admin123' },
        employee: { username: 'nhanvien1', password: 'nv123' },
        customer: { username: 'khachhang1', password: 'kh123' }
    };

    const { username, password } = credentials[role];
    document.getElementById('loginUsername').value = username;
    document.getElementById('loginPassword').value = password;
    handleLogin();
}

function handleRegister() {
    const name = document.getElementById('regName').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;

    if (!name || !phone || !username || !password) {
        showToast('Vui lòng nhập đầy đủ thông tin bắt buộc!', 'warning');
        return;
    }

    if (password.length < 6) {
        showToast('Mật khẩu phải có ít nhất 6 ký tự!', 'warning');
        return;
    }

    const result = AuthController.register(name, phone, email, username, password);
    if (result.success) {
        showToast(result.message, 'success');
        showAuthForm('loginForm');
    } else {
        showToast(result.message, 'error');
    }
}

function handleForgotPassword() {
    const phone = document.getElementById('forgotPhone').value.trim();
    if (!phone) {
        showToast('Vui lòng nhập số điện thoại!', 'warning');
        return;
    }
    showToast('Mã OTP đã được gửi đến số ' + phone + ' (Demo)', 'success');
}

function handleLogout() {
    currentUser = null;
    document.getElementById('mainApp').classList.remove('active');
    document.getElementById('loginPage').classList.add('active');
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';
    showToast('Đã đăng xuất!', 'info');
}

// ==================== NAVIGATION ====================

function enterApp() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('mainApp').classList.add('active');

    setupSidebar();
    updateUserInfo();
    loadNotifications();
    navigateTo('dashboard');
}

function setupSidebar() {
    const nav = document.getElementById('sidebarNav');
    const role = currentUser.account.role;

    let items = [];

    // Common
    items.push({ section: 'TỔNG QUAN' });
    items.push({ icon: 'dashboard', label: 'Dashboard', view: 'dashboard' });

    if (role === 'admin' || role === 'employee') {
        items.push({ section: 'QUẢN LÝ SÂN' });
        items.push({ icon: 'sports_tennis', label: 'Quản lý sân', view: 'courts' });
        items.push({ icon: 'calendar_month', label: 'Đặt sân', view: 'booking' });
        items.push({ icon: 'receipt_long', label: 'Thanh toán', view: 'payment' });

        items.push({ section: 'DỊCH VỤ' });
        items.push({ icon: 'storefront', label: 'Dịch vụ bổ sung', view: 'services' });
        items.push({ icon: 'inventory_2', label: 'Dụng cụ', view: 'equipment' });
        items.push({ icon: 'build', label: 'Bảo trì sân', view: 'maintenance' });
    }

    if (role === 'customer') {
        items.push({ section: 'ĐẶT SÂN' });
        items.push({ icon: 'calendar_month', label: 'Đặt sân', view: 'booking' });
        items.push({ icon: 'list_alt', label: 'Lịch đặt của tôi', view: 'my-bookings' });
        items.push({ icon: 'receipt_long', label: 'Thanh toán', view: 'payment' });

        items.push({ section: 'DỊCH VỤ' });
        items.push({ icon: 'storefront', label: 'Dịch vụ', view: 'services' });
    }

    if (role === 'admin') {
        items.push({ section: 'NHÂN SỰ' });
        items.push({ icon: 'group', label: 'Nhân viên', view: 'employees' });
        items.push({ icon: 'schedule', label: 'Ca làm việc', view: 'shifts' });
        items.push({ icon: 'paid', label: 'Tính lương', view: 'payroll' });

        items.push({ section: 'BÁO CÁO' });
        items.push({ icon: 'analytics', label: 'Thống kê', view: 'statistics' });
    }

    items.push({ section: 'TÀI KHOẢN' });
    items.push({ icon: 'person', label: 'Hồ sơ cá nhân', view: 'profile' });

    nav.innerHTML = items.map(item => {
        if (item.section) {
            return `<div class="nav-section-title">${item.section}</div>`;
        }
        return `<div class="nav-item" data-view="${item.view}" onclick="navigateTo('${item.view}')">
            <span class="material-icons-round">${item.icon}</span>
            <span>${item.label}</span>
        </div>`;
    }).join('');
}

function updateUserInfo() {
    const role = currentUser.account.role;
    const name = currentUser.profile?.name || 'Nguyễn Trọng Hà';
    const roleLabel = { admin: 'Quản lý', employee: 'Nhân viên', customer: 'Khách hàng' }[role];

    document.getElementById('userName').textContent = name;
    document.getElementById('userRole').textContent = roleLabel;
    document.getElementById('userAvatar').textContent = name.charAt(0).toUpperCase();
}

function loadNotifications() {
    const notifs = [
        { icon: '📅', text: 'Sân A1 được đặt lúc 18:00 hôm nay', time: '5 phút trước', bg: 'var(--info-bg)' },
        { icon: '💰', text: 'Thanh toán #PAY003 đã hoàn tất', time: '15 phút trước', bg: 'var(--success-bg)' },
        { icon: '🔧', text: 'Sân A3 đang bảo trì', time: '1 giờ trước', bg: 'var(--warning-bg)' },
    ];

    document.getElementById('notifList').innerHTML = notifs.map(n => `
        <div class="notif-item">
            <div class="notif-icon" style="background:${n.bg}">${n.icon}</div>
            <div class="notif-content">
                <p>${n.text}</p>
                <span class="notif-time">${n.time}</span>
            </div>
        </div>
    `).join('');
}

function navigateTo(viewName) {
    currentView = viewName;

    // Update nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.view === viewName);
    });

    // Update views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    const viewEl = document.getElementById(`view-${viewName}`);
    if (viewEl) viewEl.classList.add('active');

    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'booking': 'Đặt sân Pickleball',
        'my-bookings': 'Lịch đặt của tôi',
        'payment': 'Thanh toán',
        'courts': 'Quản lý sân',
        'services': 'Dịch vụ bổ sung',
        'employees': 'Quản lý nhân viên',
        'shifts': 'Ca làm việc',
        'payroll': 'Tính lương',
        'equipment': 'Quản lý dụng cụ',
        'maintenance': 'Bảo trì sân',
        'statistics': 'Thống kê & Báo cáo',
        'profile': 'Hồ sơ cá nhân'
    };
    document.getElementById('pageTitle').textContent = titles[viewName] || 'Dashboard';

    // Load view content
    const loaders = {
        'dashboard': renderDashboard,
        'booking': renderBooking,
        'my-bookings': renderMyBookings,
        'payment': renderPayments,
        'courts': renderCourts,
        'services': renderServices,
        'employees': renderEmployees,
        'shifts': renderShifts,
        'payroll': renderPayroll,
        'equipment': renderEquipment,
        'maintenance': renderMaintenance,
        'statistics': renderStatistics,
        'profile': renderProfile,
    };

    if (loaders[viewName]) loaders[viewName]();

    // Close mobile sidebar
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('show');
    }
}

// ==================== VIEW RENDERERS ====================

function renderDashboard() {
    const role = currentUser.account.role;
    const container = document.getElementById('view-dashboard');

    const totalBookings = DataStore.bookings.length;
    const todayBookings = DataStore.bookings.filter(b => b.date === new Date().toISOString().split('T')[0]).length;
    const totalRevenue = DataStore.payments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0);
    const activeCourts = DataStore.courts.filter(c => c.status !== 'maintenance').length;

    let statsHTML = '';

    if (role === 'admin' || role === 'employee') {
        statsHTML = `
        <div class="stats-cards">
            <div class="stat-card green">
                <div class="stat-card-header">
                    <span>Tổng doanh thu</span>
                    <div class="stat-card-icon green"><span class="material-icons-round">payments</span></div>
                </div>
                <div class="stat-value">${formatCurrency(totalRevenue)}</div>
                <div class="stat-change up"><span class="material-icons-round" style="font-size:14px">trending_up</span> +12.5% so với tháng trước</div>
            </div>
            <div class="stat-card blue">
                <div class="stat-card-header">
                    <span>Lượt đặt sân hôm nay</span>
                    <div class="stat-card-icon blue"><span class="material-icons-round">calendar_today</span></div>
                </div>
                <div class="stat-value">${todayBookings}</div>
                <div class="stat-change up"><span class="material-icons-round" style="font-size:14px">trending_up</span> +3 so với hôm qua</div>
            </div>
            <div class="stat-card yellow">
                <div class="stat-card-header">
                    <span>Sân hoạt động</span>
                    <div class="stat-card-icon yellow"><span class="material-icons-round">sports_tennis</span></div>
                </div>
                <div class="stat-value">${activeCourts}/${DataStore.courts.length}</div>
                <div class="stat-change"><span style="color:var(--warning)">${DataStore.courts.length - activeCourts} sân đang bảo trì</span></div>
            </div>
            <div class="stat-card red">
                <div class="stat-card-header">
                    <span>Tổng khách hàng</span>
                    <div class="stat-card-icon red"><span class="material-icons-round">group</span></div>
                </div>
                <div class="stat-value">${DataStore.customers.length}</div>
                <div class="stat-change up"><span class="material-icons-round" style="font-size:14px">trending_up</span> +2 khách mới</div>
            </div>
        </div>`;
    } else {
        const myBookings = DataStore.getBookingsByCustomerId(
            DataStore.getCustomerByAccountId(currentUser.account.id)?.id
        );
        const upcoming = myBookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length;
        const completed = myBookings.filter(b => b.status === 'completed').length;
        const totalSpent = myBookings.filter(b => b.status !== 'cancelled').reduce((s, b) => s + b.totalAmount, 0);

        statsHTML = `
        <div class="stats-cards">
            <div class="stat-card green">
                <div class="stat-card-header">
                    <span>Tổng chi tiêu</span>
                    <div class="stat-card-icon green"><span class="material-icons-round">payments</span></div>
                </div>
                <div class="stat-value">${formatCurrency(totalSpent)}</div>
            </div>
            <div class="stat-card blue">
                <div class="stat-card-header">
                    <span>Lịch đặt sắp tới</span>
                    <div class="stat-card-icon blue"><span class="material-icons-round">event</span></div>
                </div>
                <div class="stat-value">${upcoming}</div>
            </div>
            <div class="stat-card yellow">
                <div class="stat-card-header">
                    <span>Đã hoàn thành</span>
                    <div class="stat-card-icon yellow"><span class="material-icons-round">check_circle</span></div>
                </div>
                <div class="stat-value">${completed}</div>
            </div>
            <div class="stat-card red">
                <div class="stat-card-header">
                    <span>Sân khả dụng</span>
                    <div class="stat-card-icon red"><span class="material-icons-round">sports_tennis</span></div>
                </div>
                <div class="stat-value">${activeCourts}</div>
            </div>
        </div>`;
    }

    // Revenue chart
    const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    const revenueData = [650, 720, 810, 750, 900, 1050, 980, 1120, 1200, 1050, 890, 950];
    const maxRevenue = Math.max(...revenueData);

    const chartBars = months.map((m, i) => `
        <div class="chart-bar-group">
            <div class="chart-bar" style="height:${(revenueData[i] / maxRevenue) * 200}px" title="${formatCurrency(revenueData[i] * 1000)}"></div>
            <span class="chart-bar-label">${m}</span>
        </div>
    `).join('');

    // Recent bookings
    const recentBookings = DataStore.bookings.slice(-5).reverse();
    const recentHTML = recentBookings.map(b => {
        const court = DataStore.getCourtById(b.courtId);
        const customer = DataStore.getCustomerById(b.customerId);
        const statusColors = {
            confirmed: 'var(--success-bg)', pending: 'var(--warning-bg)',
            cancelled: 'var(--error-bg)', completed: 'var(--info-bg)'
        };
        const statusIcons = {
            confirmed: '✅', pending: '⏳', cancelled: '❌', completed: '✔️'
        };
        return `
        <div class="recent-item">
            <div class="recent-item-icon" style="background:${statusColors[b.status]}">${statusIcons[b.status]}</div>
            <div class="recent-item-info">
                <h5>${court?.name || 'N/A'} - ${b.timeSlot}</h5>
                <p>${customer?.name || 'N/A'} • ${formatDate(b.date)}</p>
            </div>
            <span class="recent-item-value">${formatCurrency(b.totalAmount)}</span>
        </div>`;
    }).join('');

    container.innerHTML = `
        ${statsHTML}
        <div class="dashboard-grid">
            <div class="dashboard-card">
                <div class="dashboard-card-header">
                    <h4>📊 Doanh thu theo tháng (triệu VNĐ)</h4>
                </div>
                <div class="dashboard-card-body">
                    <div class="chart-container">
                        <div class="chart-bars">${chartBars}</div>
                    </div>
                </div>
            </div>
            <div class="dashboard-card">
                <div class="dashboard-card-header">
                    <h4>📋 Đặt sân gần đây</h4>
                    <a href="#" onclick="navigateTo('${role === 'customer' ? 'my-bookings' : 'booking'}')">Xem tất cả →</a>
                </div>
                <div class="dashboard-card-body">
                    <div class="recent-list">${recentHTML}</div>
                </div>
            </div>
        </div>
    `;
}

function renderBooking() {
    const dateInput = document.getElementById('bookingDate');
    if (!dateInput.value) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }
    updateCourtSchedule();
}

function updateCourtSchedule() {
    const date = document.getElementById('bookingDate').value;
    const courtType = document.getElementById('courtType').value;

    if (!date) return;

    const { courts, schedule } = BookingController.getAvailableSlots(date, courtType);
    const container = document.getElementById('courtSchedule');

    const courtCount = courts.length;
    container.style.setProperty('--court-count', courtCount);

    const headerCells = courts.map(c => {
        const typeEmoji = c.type === 'indoor' ? '🏟️' : '☀️';
        return `<div class="schedule-header-cell">${typeEmoji} ${c.name}</div>`;
    }).join('');

    const rows = schedule.map(slot => {
        const cells = slot.courts.map(cs => {
            let btnClass = cs.status;
            let btnText = cs.status === 'available' ? 'Trống' : (cs.status === 'booked' ? 'Đã đặt' : 'Bảo trì');
            let onclick = '';

            if (cs.status === 'available') {
                onclick = `onclick="handleBookSlot('${cs.court.id}', '${date}', '${slot.timeSlot}')"`;
            }

            return `<div class="schedule-cell">
                <button class="slot-btn ${btnClass}" ${onclick}>${btnText}</button>
            </div>`;
        }).join('');

        return `<div class="schedule-row">
            <div class="schedule-time">${slot.timeSlot}</div>
            ${cells}
        </div>`;
    }).join('');

    container.innerHTML = `
        <div class="schedule-header">
            <div class="schedule-header-cell">⏰ Giờ</div>
            ${headerCells}
        </div>
        <div class="schedule-body">${rows}</div>
    `;
}

function handleBookSlot(courtId, date, timeSlot) {
    const court = DataStore.getCourtById(courtId);

    const bodyHTML = `
        <div class="payment-summary">
            <div class="payment-row"><span>Sân:</span><strong>${court.name} (${court.type === 'indoor' ? 'Trong nhà' : 'Ngoài trời'})</strong></div>
            <div class="payment-row"><span>Ngày:</span><strong>${formatDate(date)}</strong></div>
            <div class="payment-row"><span>Khung giờ:</span><strong>${timeSlot}</strong></div>
            <div class="payment-row total"><span>Thành tiền:</span><span>${formatCurrency(court.pricePerHour)}</span></div>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="confirmBooking('${courtId}', '${date}', '${timeSlot}')">
                <span class="material-icons-round">check</span> Xác nhận đặt sân
            </button>
        </div>
    `;

    openModal('Xác nhận đặt sân', bodyHTML);
}

function confirmBooking(courtId, date, timeSlot) {
    let customerId;

    if (currentUser.account.role === 'customer') {
        const cus = DataStore.getCustomerByAccountId(currentUser.account.id);
        customerId = cus?.id;
    } else {
        customerId = DataStore.customers[0]?.id; // Demo: assign to first customer
    }

    if (!customerId) {
        showToast('Không tìm thấy thông tin khách hàng!', 'error');
        closeModal();
        return;
    }

    const result = BookingController.createBooking(courtId, customerId, date, timeSlot);
    closeModal();

    if (result.success) {
        showToast(result.message, 'success');
        updateCourtSchedule();

        // Offer payment
        setTimeout(() => {
            showPaymentModal(result.booking.id);
        }, 500);
    } else {
        showToast(result.message, 'error');
    }
}

function showPaymentModal(bookingId) {
    const booking = DataStore.bookings.find(b => b.id === bookingId);
    if (!booking) return;

    const court = DataStore.getCourtById(booking.courtId);

    const bodyHTML = `
        <div class="payment-summary">
            <div class="payment-row"><span>Mã đặt sân:</span><strong>${booking.id}</strong></div>
            <div class="payment-row"><span>Sân:</span><strong>${court?.name}</strong></div>
            <div class="payment-row"><span>Ngày:</span><strong>${formatDate(booking.date)}</strong></div>
            <div class="payment-row"><span>Giờ:</span><strong>${booking.timeSlot}</strong></div>
            <div class="payment-row total"><span>Tổng thanh toán:</span><span>${formatCurrency(booking.totalAmount)}</span></div>
        </div>
        <label class="form-group" style="display:block;margin-bottom:8px">
            <span style="font-size:0.85rem;font-weight:500;color:var(--text-secondary)">Phương thức thanh toán</span>
        </label>
        <div class="payment-methods" id="paymentMethods">
            <button class="payment-method selected" onclick="selectPaymentMethod(this, 'transfer')">
                <span class="material-icons-round">account_balance</span>
                Chuyển khoản
            </button>
            <button class="payment-method" onclick="selectPaymentMethod(this, 'cash')">
                <span class="material-icons-round">money</span>
                Tiền mặt
            </button>
            <button class="payment-method" onclick="selectPaymentMethod(this, 'ewallet')">
                <span class="material-icons-round">wallet</span>
                Ví điện tử
            </button>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Thanh toán sau</button>
            <button class="btn btn-success" onclick="processPayment('${bookingId}')">
                <span class="material-icons-round">payment</span> Thanh toán ngay
            </button>
        </div>
    `;

    openModal('Thanh toán', bodyHTML);
}

let selectedPaymentMethod = 'transfer';

function selectPaymentMethod(btn, method) {
    selectedPaymentMethod = method;
    document.querySelectorAll('.payment-method').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
}

function processPayment(bookingId) {
    const result = PaymentController.processPayment(bookingId, selectedPaymentMethod);
    closeModal();

    if (result.success) {
        showToast(result.message, 'success');
        if (currentView === 'booking') updateCourtSchedule();
        if (currentView === 'payment') renderPayments();
        if (currentView === 'my-bookings') renderMyBookings();
    } else {
        showToast(result.message, 'error');
    }
}

function renderMyBookings() {
    const container = document.getElementById('myBookingsList');
    const customer = DataStore.getCustomerByAccountId(currentUser.account.id);

    if (!customer) {
        container.innerHTML = '<div class="empty-state"><span class="material-icons-round">event_busy</span><h4>Không có dữ liệu</h4></div>';
        return;
    }

    const bookings = DataStore.getBookingsByCustomerId(customer.id).reverse();

    if (bookings.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="material-icons-round">event_busy</span>
                <h4>Chưa có lịch đặt sân</h4>
                <p>Bạn chưa đặt sân nào. Hãy đặt sân ngay!</p>
                <button class="btn btn-primary" style="margin-top:16px" onclick="navigateTo('booking')">
                    <span class="material-icons-round">add</span> Đặt sân ngay
                </button>
            </div>`;
        return;
    }

    container.innerHTML = bookings.map(b => {
        const court = DataStore.getCourtById(b.courtId);
        const d = new Date(b.date);
        const statusLabels = { confirmed: 'Đã xác nhận', pending: 'Chờ xác nhận', cancelled: 'Đã hủy', completed: 'Hoàn thành' };

        let actions = '';
        if (b.status === 'pending') {
            actions = `
                <button class="btn btn-sm btn-success" onclick="showPaymentModal('${b.id}')"><span class="material-icons-round">payment</span> Thanh toán</button>
                <button class="btn btn-sm btn-danger" onclick="cancelBookingUI('${b.id}')"><span class="material-icons-round">close</span> Hủy</button>
            `;
        } else if (b.status === 'confirmed') {
            actions = `<button class="btn btn-sm btn-danger" onclick="cancelBookingUI('${b.id}')"><span class="material-icons-round">close</span> Hủy</button>`;
        }

        return `
        <div class="booking-card">
            <div class="booking-date-badge">
                <span class="day">${d.getDate()}</span>
                <span class="month">Th${d.getMonth() + 1}</span>
            </div>
            <div class="booking-info">
                <h4>${court?.name || 'N/A'}</h4>
                <p>${court?.type === 'indoor' ? 'Sân trong nhà' : 'Sân ngoài trời'}</p>
                <div class="booking-meta">
                    <span><span class="material-icons-round">schedule</span> ${b.timeSlot}</span>
                    <span><span class="material-icons-round">payments</span> ${formatCurrency(b.totalAmount)}</span>
                </div>
            </div>
            <span class="status-badge ${b.status}">${statusLabels[b.status]}</span>
            <div class="booking-actions">${actions}</div>
        </div>`;
    }).join('');
}

function cancelBookingUI(bookingId) {
    if (confirm('Bạn có chắc muốn hủy lịch đặt sân này?')) {
        const result = BookingController.cancelBooking(bookingId);
        if (result.success) {
            showToast(result.message, 'success');
            renderMyBookings();
        } else {
            showToast(result.message, 'error');
        }
    }
}

function renderPayments() {
    const container = document.getElementById('paymentsContainer');

    let bookingsToShow = DataStore.bookings;
    if (currentUser.account.role === 'customer') {
        const cus = DataStore.getCustomerByAccountId(currentUser.account.id);
        if (cus) bookingsToShow = DataStore.getBookingsByCustomerId(cus.id);
    }

    const rows = bookingsToShow.reverse().map(b => {
        const court = DataStore.getCourtById(b.courtId);
        const customer = DataStore.getCustomerById(b.customerId);
        const payment = DataStore.getPaymentByBookingId(b.id);

        const paymentStatus = payment ? payment.status : 'unpaid';
        const statusLabels = { completed: 'Đã thanh toán', pending: 'Chờ thanh toán', refunded: 'Đã hoàn tiền', unpaid: 'Chưa thanh toán' };
        const statusClass = { completed: 'confirmed', pending: 'pending', refunded: 'cancelled', unpaid: 'pending' };

        let action = '';
        if (!payment && b.status !== 'cancelled') {
            action = `<button class="btn btn-sm btn-success" onclick="showPaymentModal('${b.id}')"><span class="material-icons-round">payment</span></button>`;
        }

        return `<tr>
            <td>${b.id}</td>
            <td>${customer?.name || 'N/A'}</td>
            <td>${court?.name || 'N/A'}</td>
            <td>${formatDate(b.date)}</td>
            <td>${b.timeSlot}</td>
            <td>${formatCurrency(b.totalAmount)}</td>
            <td><span class="status-badge ${statusClass[paymentStatus]}">${statusLabels[paymentStatus]}</span></td>
            <td>${action}</td>
        </tr>`;
    }).join('');

    container.innerHTML = `
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Mã đặt</th>
                        <th>Khách hàng</th>
                        <th>Sân</th>
                        <th>Ngày</th>
                        <th>Giờ</th>
                        <th>Số tiền</th>
                        <th>Trạng thái</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

function renderCourts() {
    const container = document.getElementById('courtsGrid');

    const courtEmojis = { indoor: '🏟️', outdoor: '☀️' };
    const statusLabels = { available: 'Sẵn sàng', maintenance: 'Bảo trì', booked: 'Đang sử dụng' };
    const statusClass = { available: 'active', maintenance: 'maintenance-status', booked: 'pending' };

    container.innerHTML = DataStore.courts.map(c => `
        <div class="card">
            <div class="card-image">${courtEmojis[c.type]}</div>
            <div class="card-body">
                <h4>${c.name}</h4>
                <p>${c.type === 'indoor' ? 'Sân trong nhà' : 'Sân ngoài trời'}</p>
                <span class="status-badge ${statusClass[c.status]}">${statusLabels[c.status]}</span>
            </div>
            <div class="card-footer">
                <span class="card-price">${formatCurrency(c.pricePerHour)}/giờ</span>
                <div class="table-actions">
                    <button class="btn-icon" title="Sửa" onclick="editCourtModal('${c.id}')"><span class="material-icons-round">edit</span></button>
                </div>
            </div>
        </div>
    `).join('');
}

function showAddCourtModal() {
    openModal('Thêm sân mới', `
        <div class="form-group">
            <label>Tên sân</label>
            <input type="text" id="newCourtName" class="form-control" placeholder="VD: Sân C1">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Loại sân</label>
                <select id="newCourtType" class="form-control">
                    <option value="indoor">Sân trong nhà</option>
                    <option value="outdoor">Sân ngoài trời</option>
                </select>
            </div>
            <div class="form-group">
                <label>Giá/giờ (VNĐ)</label>
                <input type="number" id="newCourtPrice" class="form-control" value="150000">
            </div>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="addCourt()">
                <span class="material-icons-round">add</span> Thêm sân
            </button>
        </div>
    `);
}

function addCourt() {
    const name = document.getElementById('newCourtName').value.trim();
    const type = document.getElementById('newCourtType').value;
    const price = parseInt(document.getElementById('newCourtPrice').value) || 150000;

    if (!name) { showToast('Vui lòng nhập tên sân!', 'warning'); return; }

    const courtId = DataStore.generateId('CT');
    const court = new Court(courtId, name, type, 'available', price);
    DataStore.courts.push(court);

    closeModal();
    showToast('Thêm sân thành công!', 'success');
    renderCourts();
}

function editCourtModal(courtId) {
    const court = DataStore.getCourtById(courtId);
    if (!court) return;

    openModal('Chỉnh sửa sân', `
        <div class="form-group">
            <label>Tên sân</label>
            <input type="text" id="editCourtName" class="form-control" value="${court.name}">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Trạng thái</label>
                <select id="editCourtStatus" class="form-control">
                    <option value="available" ${court.status === 'available' ? 'selected' : ''}>Sẵn sàng</option>
                    <option value="maintenance" ${court.status === 'maintenance' ? 'selected' : ''}>Bảo trì</option>
                </select>
            </div>
            <div class="form-group">
                <label>Giá/giờ (VNĐ)</label>
                <input type="number" id="editCourtPrice" class="form-control" value="${court.pricePerHour}">
            </div>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="updateCourt('${courtId}')">
                <span class="material-icons-round">save</span> Lưu thay đổi
            </button>
        </div>
    `);
}

function updateCourt(courtId) {
    const court = DataStore.getCourtById(courtId);
    court.name = document.getElementById('editCourtName').value.trim();
    court.status = document.getElementById('editCourtStatus').value;
    court.pricePerHour = parseInt(document.getElementById('editCourtPrice').value) || court.pricePerHour;

    closeModal();
    showToast('Cập nhật sân thành công!', 'success');
    renderCourts();
}

function renderServices() {
    const container = document.getElementById('servicesGrid');
    const isCustomer = currentUser.account.role === 'customer';

    if (isCustomer) {
        document.getElementById('btnAddService').style.display = 'none';
    }

    const categoryEmojis = { drink: '🥤', equipment: '🏓', coaching: '👨‍🏫' };
    const categoryLabels = { drink: 'Đồ uống', equipment: 'Dụng cụ', coaching: 'Huấn luyện' };

    container.innerHTML = DataStore.services.filter(s => s.isActive).map(s => `
        <div class="card">
            <div class="card-image">${categoryEmojis[s.category]}</div>
            <div class="card-body">
                <h4>${s.name}</h4>
                <p>${s.description || categoryLabels[s.category]}</p>
                <span class="status-badge confirmed">${categoryLabels[s.category]}</span>
                ${s.promotion ? `<span class="status-badge pending" style="margin-left:6px">🎁 ${s.promotion}</span>` : ''}
            </div>
            <div class="card-footer">
                <span class="card-price">${formatCurrency(s.price)}</span>
                ${!isCustomer ? `<button class="btn-icon" onclick="editServiceModal('${s.id}')"><span class="material-icons-round">edit</span></button>` : ''}
            </div>
        </div>
    `).join('');
}

function showAddServiceModal() {
    openModal('Thêm dịch vụ', `
        <div class="form-group">
            <label>Tên dịch vụ</label>
            <input type="text" id="newSvcName" class="form-control" placeholder="VD: Nước cam">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Danh mục</label>
                <select id="newSvcCategory" class="form-control">
                    <option value="drink">Đồ uống</option>
                    <option value="equipment">Dụng cụ</option>
                    <option value="coaching">Huấn luyện</option>
                </select>
            </div>
            <div class="form-group">
                <label>Giá (VNĐ)</label>
                <input type="number" id="newSvcPrice" class="form-control" value="10000">
            </div>
        </div>
        <div class="form-group">
            <label>Mô tả</label>
            <input type="text" id="newSvcDesc" class="form-control" placeholder="Mô tả ngắn">
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="addService()"><span class="material-icons-round">add</span> Thêm</button>
        </div>
    `);
}

function addService() {
    const name = document.getElementById('newSvcName').value.trim();
    const category = document.getElementById('newSvcCategory').value;
    const price = parseInt(document.getElementById('newSvcPrice').value) || 0;
    const desc = document.getElementById('newSvcDesc').value.trim();

    if (!name) { showToast('Vui lòng nhập tên dịch vụ!', 'warning'); return; }

    DataStore.services.push(new Service(DataStore.generateId('SV'), name, price, category, desc));
    closeModal();
    showToast('Thêm dịch vụ thành công!', 'success');
    renderServices();
}

function editServiceModal(svcId) {
    const svc = DataStore.services.find(s => s.id === svcId);
    if (!svc) return;

    openModal('Chỉnh sửa dịch vụ', `
        <div class="form-group">
            <label>Tên dịch vụ</label>
            <input type="text" id="editSvcName" class="form-control" value="${svc.name}">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Giá (VNĐ)</label>
                <input type="number" id="editSvcPrice" class="form-control" value="${svc.price}">
            </div>
            <div class="form-group">
                <label>Khuyến mãi</label>
                <input type="text" id="editSvcPromo" class="form-control" value="${svc.promotion || ''}" placeholder="VD: Giảm 10%">
            </div>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="updateService('${svcId}')"><span class="material-icons-round">save</span> Lưu</button>
        </div>
    `);
}

function updateService(svcId) {
    const svc = DataStore.services.find(s => s.id === svcId);
    svc.name = document.getElementById('editSvcName').value.trim();
    svc.price = parseInt(document.getElementById('editSvcPrice').value) || svc.price;
    svc.promotion = document.getElementById('editSvcPromo').value.trim() || null;

    closeModal();
    showToast('Cập nhật dịch vụ thành công!', 'success');
    renderServices();
}

function renderEmployees() {
    const tbody = document.getElementById('employeeTableBody');

    tbody.innerHTML = DataStore.employees.map(e => `
        <tr>
            <td><strong>${e.code}</strong></td>
            <td>${e.name}</td>
            <td>${e.phone}</td>
            <td>${e.email}</td>
            <td>${e.position}</td>
            <td><span class="status-badge ${e.isActive ? 'active' : 'inactive'}">${e.isActive ? 'Hoạt động' : 'Ngưng'}</span></td>
            <td>
                <div class="table-actions">
                    <button class="btn-icon" title="Sửa" onclick="editEmployeeModal('${e.id}')"><span class="material-icons-round">edit</span></button>
                    <button class="btn-icon" title="Xóa" onclick="deleteEmployeeUI('${e.id}')" style="color:var(--error)"><span class="material-icons-round">delete</span></button>
                </div>
            </td>
        </tr>
    `).join('');
}

function filterEmployees() {
    const query = document.getElementById('employeeSearch').value.toLowerCase();
    const rows = document.querySelectorAll('#employeeTableBody tr');
    rows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
    });
}

function showAddEmployeeModal() {
    openModal('Thêm nhân viên mới', `
        <div class="form-row">
            <div class="form-group">
                <label>Mã nhân viên</label>
                <input type="text" id="newEmpCode" class="form-control" placeholder="VD: NV005">
            </div>
            <div class="form-group">
                <label>Họ tên</label>
                <input type="text" id="newEmpName" class="form-control" placeholder="Nguyễn Văn X">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Số điện thoại</label>
                <input type="tel" id="newEmpPhone" class="form-control" placeholder="0901234567">
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" id="newEmpEmail" class="form-control" placeholder="email@example.com">
            </div>
        </div>
        <div class="form-group">
            <label>Chức vụ</label>
            <select id="newEmpPosition" class="form-control">
                <option>Nhân viên sân</option>
                <option>Thu ngân</option>
                <option>Bảo vệ</option>
            </select>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="addEmployeeSubmit()"><span class="material-icons-round">person_add</span> Thêm</button>
        </div>
    `);
}

function addEmployeeSubmit() {
    const code = document.getElementById('newEmpCode').value.trim();
    const name = document.getElementById('newEmpName').value.trim();
    const phone = document.getElementById('newEmpPhone').value.trim();
    const email = document.getElementById('newEmpEmail').value.trim();
    const position = document.getElementById('newEmpPosition').value;

    if (!code || !name || !phone) { showToast('Vui lòng nhập đầy đủ thông tin!', 'warning'); return; }

    const result = EmployeeController.addEmployee(code, name, phone, email, position);
    closeModal();

    if (result.success) {
        showToast(result.message, 'success');
        renderEmployees();
    } else {
        showToast(result.message, 'error');
    }
}

function editEmployeeModal(empId) {
    const emp = DataStore.getEmployeeById(empId);
    if (!emp) return;

    openModal('Cập nhật thông tin nhân viên', `
        <div class="form-row">
            <div class="form-group">
                <label>Mã NV</label>
                <input type="text" class="form-control" value="${emp.code}" disabled>
            </div>
            <div class="form-group">
                <label>Họ tên</label>
                <input type="text" id="editEmpName" class="form-control" value="${emp.name}">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Số điện thoại</label>
                <input type="tel" id="editEmpPhone" class="form-control" value="${emp.phone}">
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" id="editEmpEmail" class="form-control" value="${emp.email}">
            </div>
        </div>
        <div class="form-group">
            <label>Chức vụ</label>
            <input type="text" id="editEmpPosition" class="form-control" value="${emp.position}">
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="updateEmployeeSubmit('${empId}')"><span class="material-icons-round">save</span> Lưu</button>
        </div>
    `);
}

function updateEmployeeSubmit(empId) {
    const data = {
        name: document.getElementById('editEmpName').value.trim(),
        phone: document.getElementById('editEmpPhone').value.trim(),
        email: document.getElementById('editEmpEmail').value.trim(),
        position: document.getElementById('editEmpPosition').value.trim(),
    };

    const result = EmployeeController.updateEmployee(empId, data);
    closeModal();

    if (result.success) {
        showToast(result.message, 'success');
        renderEmployees();
    } else {
        showToast(result.message, 'error');
    }
}

function deleteEmployeeUI(empId) {
    const emp = DataStore.getEmployeeById(empId);
    if (!emp) return;

    if (confirm(`Bạn có chắc muốn vô hiệu hóa nhân viên ${emp.name}?`)) {
        const result = EmployeeController.deleteEmployee(empId);
        if (result.success) {
            showToast(result.message, 'success');
            renderEmployees();
        } else {
            showToast(result.message, 'error');
        }
    }
}

function renderShifts() {
    const container = document.getElementById('shiftContainer');

    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - today.getDay() + 1);

    const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'];
    const shiftLabels = { morning: 'Sáng', afternoon: 'Chiều', evening: 'Tối' };

    const daysHTML = days.map((dayName, i) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        const ds = d.toISOString().split('T')[0];
        const dayShifts = DataStore.getShiftsByDate(ds);

        const shiftsHTML = dayShifts.map(s => {
            const emp = DataStore.getEmployeeById(s.employeeId);
            return `<div class="shift-item ${s.shiftType}">
                <strong>${shiftLabels[s.shiftType]}</strong><br>
                ${emp?.name || 'N/A'}<br>
                <small>${s.startTime} - ${s.endTime}</small>
            </div>`;
        }).join('');

        return `<div class="shift-day">
            <div class="shift-day-header">${dayName}<br><small>${d.getDate()}/${d.getMonth() + 1}</small></div>
            ${shiftsHTML}
        </div>`;
    }).join('');

    const weekStart = new Date(monday);
    const weekEnd = new Date(monday);
    weekEnd.setDate(monday.getDate() + 6);

    container.innerHTML = `
        <div class="shift-week-header">
            <h4>📅 Tuần ${formatDate(weekStart.toISOString())} - ${formatDate(weekEnd.toISOString())}</h4>
        </div>
        <div class="shift-grid">${daysHTML}</div>
    `;
}

function showAddShiftModal() {
    const empOptions = DataStore.employees.filter(e => e.isActive).map(e =>
        `<option value="${e.id}">${e.code} - ${e.name}</option>`
    ).join('');

    openModal('Tạo ca làm việc', `
        <div class="form-group">
            <label>Nhân viên</label>
            <select id="newShiftEmp" class="form-control">${empOptions}</select>
        </div>
        <div class="form-group">
            <label>Ngày</label>
            <input type="date" id="newShiftDate" class="form-control" value="${new Date().toISOString().split('T')[0]}">
        </div>
        <div class="form-group">
            <label>Ca làm</label>
            <select id="newShiftType" class="form-control" onchange="updateShiftTimes()">
                <option value="morning">Sáng (06:00 - 12:00)</option>
                <option value="afternoon">Chiều (12:00 - 18:00)</option>
                <option value="evening">Tối (18:00 - 22:00)</option>
            </select>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Giờ bắt đầu</label>
                <input type="time" id="newShiftStart" class="form-control" value="06:00">
            </div>
            <div class="form-group">
                <label>Giờ kết thúc</label>
                <input type="time" id="newShiftEnd" class="form-control" value="12:00">
            </div>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="addShiftSubmit()"><span class="material-icons-round">add</span> Tạo ca</button>
        </div>
    `);
}

function updateShiftTimes() {
    const type = document.getElementById('newShiftType').value;
    const times = { morning: ['06:00', '12:00'], afternoon: ['12:00', '18:00'], evening: ['18:00', '22:00'] };
    document.getElementById('newShiftStart').value = times[type][0];
    document.getElementById('newShiftEnd').value = times[type][1];
}

function addShiftSubmit() {
    const empId = document.getElementById('newShiftEmp').value;
    const date = document.getElementById('newShiftDate').value;
    const type = document.getElementById('newShiftType').value;
    const start = document.getElementById('newShiftStart').value;
    const end = document.getElementById('newShiftEnd').value;

    const result = ShiftController.createShift(empId, date, type, start, end);
    closeModal();

    if (result.success) {
        showToast(result.message, 'success');
        renderShifts();
    } else {
        showToast(result.message, 'error');
    }
}

function renderPayroll() {
    const container = document.getElementById('payrollContainer');
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    const payrollData = DataStore.employees.filter(e => e.isActive).map(emp => {
        return { ...PayrollController.calculatePayroll(emp.id, month, year), employee: emp };
    });

    const totalPayroll = payrollData.reduce((s, p) => s + p.totalSalary, 0);
    const totalShifts = payrollData.reduce((s, p) => s + p.totalShifts, 0);

    const rows = payrollData.map(p => `
        <tr>
            <td><strong>${p.employee.code}</strong></td>
            <td>${p.employee.name}</td>
            <td>${p.employee.position}</td>
            <td>${p.totalShifts}</td>
            <td>${formatCurrency(p.baseSalary)}</td>
            <td style="color:var(--success)">${formatCurrency(p.bonus)}</td>
            <td><strong>${formatCurrency(p.totalSalary)}</strong></td>
        </tr>
    `).join('');

    container.innerHTML = `
        <div class="payroll-summary">
            <div class="payroll-card">
                <div class="payroll-label">Kỳ lương</div>
                <div class="payroll-value" style="color:var(--primary-light)">Tháng ${month}/${year}</div>
            </div>
            <div class="payroll-card">
                <div class="payroll-label">Tổng ca làm</div>
                <div class="payroll-value" style="color:var(--info)">${totalShifts}</div>
            </div>
            <div class="payroll-card">
                <div class="payroll-label">Tổng lương</div>
                <div class="payroll-value" style="color:var(--accent)">${formatCurrency(totalPayroll)}</div>
            </div>
            <div class="payroll-card">
                <div class="payroll-label">Nhân viên</div>
                <div class="payroll-value" style="color:var(--success)">${payrollData.length}</div>
            </div>
        </div>
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Mã NV</th>
                        <th>Họ tên</th>
                        <th>Chức vụ</th>
                        <th>Số ca</th>
                        <th>Lương cơ bản</th>
                        <th>Thưởng</th>
                        <th>Tổng lương</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

function renderEquipment() {
    const container = document.getElementById('equipmentGrid');

    const conditionLabels = { good: 'Tốt', worn: 'Cũ', broken: 'Hỏng' };
    const conditionClass = { good: 'confirmed', worn: 'pending', broken: 'cancelled' };
    const categoryEmojis = { 'Vợt': '🏓', 'Bóng': '🟡', 'Lưới': '🕸️', 'Phụ kiện': '🎒' };

    container.innerHTML = DataStore.equipment.map(eq => `
        <div class="card">
            <div class="card-image">${categoryEmojis[eq.category] || '📦'}</div>
            <div class="card-body">
                <h4>${eq.name}</h4>
                <p>Danh mục: ${eq.category}</p>
                <div style="display:flex;gap:8px;align-items:center">
                    <span class="status-badge ${conditionClass[eq.condition]}">${conditionLabels[eq.condition]}</span>
                    <span style="font-size:0.85rem;color:var(--text-secondary)">SL: <strong>${eq.quantity}</strong></span>
                </div>
            </div>
            <div class="card-footer">
                <span style="font-size:0.85rem;color:var(--text-muted)">Kho dụng cụ</span>
                <button class="btn-icon" onclick="editEquipmentModal('${eq.id}')"><span class="material-icons-round">edit</span></button>
            </div>
        </div>
    `).join('');
}

function showAddEquipmentModal() {
    openModal('Thêm dụng cụ', `
        <div class="form-group">
            <label>Tên dụng cụ</label>
            <input type="text" id="newEqName" class="form-control" placeholder="VD: Vợt mới">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Số lượng</label>
                <input type="number" id="newEqQty" class="form-control" value="1">
            </div>
            <div class="form-group">
                <label>Danh mục</label>
                <select id="newEqCat" class="form-control">
                    <option>Vợt</option><option>Bóng</option><option>Lưới</option><option>Phụ kiện</option>
                </select>
            </div>
        </div>
        <div class="form-group">
            <label>Tình trạng</label>
            <select id="newEqCond" class="form-control">
                <option value="good">Tốt</option><option value="worn">Cũ</option><option value="broken">Hỏng</option>
            </select>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="addEquipmentSubmit()"><span class="material-icons-round">add</span> Thêm</button>
        </div>
    `);
}

function addEquipmentSubmit() {
    const name = document.getElementById('newEqName').value.trim();
    const qty = parseInt(document.getElementById('newEqQty').value) || 1;
    const cat = document.getElementById('newEqCat').value;
    const cond = document.getElementById('newEqCond').value;

    if (!name) { showToast('Vui lòng nhập tên dụng cụ!', 'warning'); return; }

    DataStore.equipment.push(new Equipment(DataStore.generateId('EQ'), name, qty, cond, cat));
    closeModal();
    showToast('Thêm dụng cụ thành công!', 'success');
    renderEquipment();
}

function editEquipmentModal(eqId) {
    const eq = DataStore.equipment.find(e => e.id === eqId);
    if (!eq) return;

    openModal('Cập nhật dụng cụ', `
        <div class="form-group">
            <label>Tên dụng cụ</label>
            <input type="text" id="editEqName" class="form-control" value="${eq.name}">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Số lượng</label>
                <input type="number" id="editEqQty" class="form-control" value="${eq.quantity}">
            </div>
            <div class="form-group">
                <label>Tình trạng</label>
                <select id="editEqCond" class="form-control">
                    <option value="good" ${eq.condition === 'good' ? 'selected' : ''}>Tốt</option>
                    <option value="worn" ${eq.condition === 'worn' ? 'selected' : ''}>Cũ</option>
                    <option value="broken" ${eq.condition === 'broken' ? 'selected' : ''}>Hỏng</option>
                </select>
            </div>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="updateEquipmentSubmit('${eqId}')"><span class="material-icons-round">save</span> Lưu</button>
        </div>
    `);
}

function updateEquipmentSubmit(eqId) {
    const eq = DataStore.equipment.find(e => e.id === eqId);
    eq.name = document.getElementById('editEqName').value.trim();
    eq.quantity = parseInt(document.getElementById('editEqQty').value) || eq.quantity;
    eq.condition = document.getElementById('editEqCond').value;

    closeModal();
    showToast('Cập nhật dụng cụ thành công!', 'success');
    renderEquipment();
}

function renderMaintenance() {
    const container = document.getElementById('maintenanceList');

    const statusLabels = { pending: 'Chờ xử lý', in_progress: 'Đang xử lý', completed: 'Hoàn tất' };
    const statusClass = { pending: 'pending', in_progress: 'maintenance-status', completed: 'confirmed' };

    if (DataStore.maintenance.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="material-icons-round">build</span>
                <h4>Không có yêu cầu bảo trì</h4>
                <p>Tất cả sân đang hoạt động bình thường</p>
            </div>`;
        return;
    }

    container.innerHTML = DataStore.maintenance.map(m => {
        const court = DataStore.getCourtById(m.courtId);
        return `
        <div class="maintenance-card">
            <div class="maintenance-icon"><span class="material-icons-round">build</span></div>
            <div class="maintenance-info">
                <h4>${court?.name || 'N/A'} - Yêu cầu bảo trì #${m.id}</h4>
                <p>${m.description}</p>
                <div style="display:flex;gap:12px;align-items:center">
                    <span class="status-badge ${statusClass[m.status]}">${statusLabels[m.status]}</span>
                    <span style="font-size:0.75rem;color:var(--text-muted)">${formatDate(m.createdAt)}</span>
                </div>
            </div>
            <div style="display:flex;gap:8px">
                ${m.status !== 'completed' ? `
                    <button class="btn btn-sm btn-success" onclick="updateMaintenanceStatus('${m.id}', '${m.status === 'pending' ? 'in_progress' : 'completed'}')">
                        <span class="material-icons-round">${m.status === 'pending' ? 'play_arrow' : 'check'}</span>
                        ${m.status === 'pending' ? 'Bắt đầu' : 'Hoàn tất'}
                    </button>
                ` : ''}
            </div>
        </div>`;
    }).join('');
}

function showAddMaintenanceModal() {
    const courtOptions = DataStore.courts.map(c =>
        `<option value="${c.id}">${c.name}</option>`
    ).join('');

    openModal('Tạo yêu cầu bảo trì', `
        <div class="form-group">
            <label>Sân</label>
            <select id="newMtCourt" class="form-control">${courtOptions}</select>
        </div>
        <div class="form-group">
            <label>Mô tả yêu cầu</label>
            <textarea id="newMtDesc" class="form-control" rows="3" style="resize:vertical;min-height:80px" placeholder="Mô tả chi tiết yêu cầu bảo trì..."></textarea>
        </div>
        <div class="modal-footer" style="padding:0;border:none;margin-top:16px">
            <button class="btn btn-outline" onclick="closeModal()">Hủy</button>
            <button class="btn btn-primary" onclick="addMaintenanceSubmit()"><span class="material-icons-round">build</span> Tạo yêu cầu</button>
        </div>
    `);
}

function addMaintenanceSubmit() {
    const courtId = document.getElementById('newMtCourt').value;
    const desc = document.getElementById('newMtDesc').value.trim();

    if (!desc) { showToast('Vui lòng nhập mô tả!', 'warning'); return; }

    const mt = new MaintenanceRequest(DataStore.generateId('MT'), courtId, desc);
    DataStore.maintenance.push(mt);

    // Update court status
    const court = DataStore.getCourtById(courtId);
    if (court) court.status = 'maintenance';

    closeModal();
    showToast('Tạo yêu cầu bảo trì thành công!', 'success');
    renderMaintenance();
}

function updateMaintenanceStatus(mtId, newStatus) {
    const mt = DataStore.maintenance.find(m => m.id === mtId);
    if (!mt) return;

    mt.status = newStatus;

    if (newStatus === 'completed') {
        const court = DataStore.getCourtById(mt.courtId);
        if (court) court.status = 'available';
    }

    showToast('Cập nhật trạng thái thành công!', 'success');
    renderMaintenance();
}

function renderStatistics() {
    const container = document.getElementById('statsContainer');

    const totalRevenue = DataStore.payments.filter(p => p.status === 'completed').reduce((s, p) => s + p.amount, 0);
    const totalBookings = DataStore.bookings.length;
    const completedBookings = DataStore.bookings.filter(b => b.status === 'completed').length;
    const cancelledBookings = DataStore.bookings.filter(b => b.status === 'cancelled').length;

    // Revenue by court
    const courtRevenue = {};
    DataStore.bookings.filter(b => b.status !== 'cancelled').forEach(b => {
        const court = DataStore.getCourtById(b.courtId);
        const name = court?.name || 'N/A';
        courtRevenue[name] = (courtRevenue[name] || 0) + b.totalAmount;
    });

    const courtRevenueRows = Object.entries(courtRevenue).map(([name, amount]) => `
        <div class="recent-item">
            <div class="recent-item-icon" style="background:var(--primary-50)">🏓</div>
            <div class="recent-item-info">
                <h5>${name}</h5>
                <p>Doanh thu sân</p>
            </div>
            <span class="recent-item-value">${formatCurrency(amount)}</span>
        </div>
    `).join('');

    // Monthly chart
    const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    const monthlyData = [18, 22, 28, 24, 32, 38, 35, 40, 42, 38, 30, 34];
    const maxBookings = Math.max(...monthlyData);

    const chartBars = months.map((m, i) => `
        <div class="chart-bar-group">
            <div class="chart-bar" style="height:${(monthlyData[i] / maxBookings) * 200}px" title="${monthlyData[i]} lượt đặt"></div>
            <span class="chart-bar-label">${m}</span>
        </div>
    `).join('');

    container.innerHTML = `
        <div class="stats-cards">
            <div class="stat-card green">
                <div class="stat-card-header">
                    <span>Tổng doanh thu</span>
                    <div class="stat-card-icon green"><span class="material-icons-round">payments</span></div>
                </div>
                <div class="stat-value">${formatCurrency(totalRevenue)}</div>
            </div>
            <div class="stat-card blue">
                <div class="stat-card-header">
                    <span>Tổng lượt đặt</span>
                    <div class="stat-card-icon blue"><span class="material-icons-round">event</span></div>
                </div>
                <div class="stat-value">${totalBookings}</div>
            </div>
            <div class="stat-card yellow">
                <div class="stat-card-header">
                    <span>Hoàn thành</span>
                    <div class="stat-card-icon yellow"><span class="material-icons-round">check_circle</span></div>
                </div>
                <div class="stat-value">${completedBookings}</div>
            </div>
            <div class="stat-card red">
                <div class="stat-card-header">
                    <span>Đã hủy</span>
                    <div class="stat-card-icon red"><span class="material-icons-round">cancel</span></div>
                </div>
                <div class="stat-value">${cancelledBookings}</div>
            </div>
        </div>
        <div class="stats-grid">
            <div class="dashboard-card">
                <div class="dashboard-card-header">
                    <h4>📊 Lượt đặt sân theo tháng</h4>
                </div>
                <div class="dashboard-card-body">
                    <div class="chart-container">
                        <div class="chart-bars">${chartBars}</div>
                    </div>
                </div>
            </div>
            <div class="dashboard-card">
                <div class="dashboard-card-header">
                    <h4>💰 Doanh thu theo sân</h4>
                </div>
                <div class="dashboard-card-body">
                    <div class="recent-list">${courtRevenueRows}</div>
                </div>
            </div>
        </div>
    `;
}

function exportReport() {
    showToast('Đang xuất báo cáo... (Demo)', 'info');
    setTimeout(() => showToast('Báo cáo đã được tạo thành công!', 'success'), 1500);
}

function renderProfile() {
    const container = document.getElementById('profileContainer');
    const role = currentUser.account.role;

    let profile;
    if (role === 'customer') {
        profile = DataStore.getCustomerByAccountId(currentUser.account.id);
    } else if (role === 'employee') {
        profile = DataStore.getEmployeeByAccountId(currentUser.account.id);
    } else {
        profile = { name: 'Quản lí hệ thống', phone: '0900000000', email: 'admin@picklehub.vn' };
    }

    const roleLabel = { admin: 'Quản lý', employee: 'Nhân viên', customer: 'Khách hàng' }[role];

    container.innerHTML = `
        <div class="profile-header">
            <div class="profile-avatar">${(profile?.name || 'A').charAt(0)}</div>
            <div class="profile-details">
                <h3>${profile?.name || 'N/A'}</h3>
                <p><span class="status-badge confirmed">${roleLabel}</span></p>
            </div>
        </div>
        <div class="profile-form">
            <h4 style="margin-bottom:16px">Thông tin cá nhân</h4>
            <div class="form-group">
                <label>Họ và tên</label>
                <input type="text" class="form-control" value="${profile?.name || ''}" id="profileName">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Số điện thoại</label>
                    <input type="tel" class="form-control" value="${profile?.phone || ''}" id="profilePhone">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" class="form-control" value="${profile?.email || ''}" id="profileEmail">
                </div>
            </div>
            <div class="form-group">
                <label>Tên đăng nhập</label>
                <input type="text" class="form-control" value="${currentUser.account.username}" disabled>
            </div>
            <button class="btn btn-primary" onclick="updateProfile()" style="margin-top:8px">
                <span class="material-icons-round">save</span> Lưu thay đổi
            </button>
        </div>
    `;
}

function updateProfile() {
    const role = currentUser.account.role;
    let profile;

    if (role === 'customer') {
        profile = DataStore.getCustomerByAccountId(currentUser.account.id);
    } else if (role === 'employee') {
        profile = DataStore.getEmployeeByAccountId(currentUser.account.id);
    }

    if (profile) {
        profile.name = document.getElementById('profileName').value.trim() || profile.name;
        profile.phone = document.getElementById('profilePhone').value.trim() || profile.phone;
        profile.email = document.getElementById('profileEmail').value.trim() || profile.email;
        currentUser.profile = profile;
        updateUserInfo();
    }

    showToast('Cập nhật thông tin thành công!', 'success');
}

// ==================== INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', () => {
    DataStore.init();

    // Set date inputs
    const today = new Date().toISOString().split('T')[0];
    const bookingDate = document.getElementById('bookingDate');
    if (bookingDate) bookingDate.value = today;

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#notifBtn') && !e.target.closest('#notifDropdown')) {
            document.getElementById('notifDropdown').classList.remove('show');
        }
    });

    // Enter key for login
    document.getElementById('loginPassword').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });

    console.log('%c🏓 PickleHub - Hệ thống Quản lý Sân Pickleball', 'font-size:16px;font-weight:bold;color:#1B6B3A');
    console.log('%cBCE Architecture: Boundary → Controller → Entity', 'color:#94A3B8');
});
