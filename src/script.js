const SECRET_CODE = "2308";
const  WELCOME_DISPLAY_TIME = 3000;
function checkCode() {
    const codeInput = document.getElementById('secretCode').value.toLowerCase().trim();
    const loginSection = document.getElementById('login-section');
    const welcomeSection = document.getElementById('welcome-section');
    const errorMessage = document.getElementById('error-message');

    if (codeInput === SECRET_CODE) {
        // BƯỚC 1: Ẩn phần đăng nhập và Hiện Lời Chào mừng
        loginSection.classList.add('hidden');
        welcomeSection.classList.remove('hidden');

        // TÙY CHỌN TỰ ĐỘNG: Nếu muốn chuyển sang trang chủ sau 3 giây mà không cần bấm nút:
        setTimeout(showHomePage, WELCOME_DISPLAY_TIME);

    } else {
        // Mật khẩu SAI
        errorMessage.textContent = "Sai ròi Híu mụp!";
        document.getElementById('secretCode').value = "";
    }
}

// Hàm mới để chuyển từ lời chào mừng sang Trang Chủ
function showHomePage() {
    const welcomeSection = document.getElementById('welcome-section');
    const homePage = document.getElementById('home-page');

    // BƯỚC 3: Ẩn lời chào mừng và Hiện Trang Chủ
    welcomeSection.classList.add('hidden');
    homePage.classList.remove('hidden');

}
function toggleContent(targetId) {
    const textElement = document.getElementById(targetId);

    if (textElement.classList.contains('hidden')) {
        // Nếu đang ẩn, thì hiện ra
        textElement.classList.remove('hidden');
        textElement.style.animation = 'fade-in 0.6s ease-out forwards';
    } else {
        // Nếu đang hiện, thì ẩn đi
        textElement.classList.add('hidden');
        textElement.style.animation = 'none';
    }
}

// Lắng nghe sự kiện nhấp chuột trên tất cả các tiêu đề kích hoạt
document.addEventListener('DOMContentLoaded', () => {
    const triggers = document.querySelectorAll('.toggle-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            // Lấy ID mục tiêu từ thuộc tính data-target
            const targetId = this.getAttribute('data-target');

            // Gọi hàm toggle với ID mục tiêu
            toggleContent(targetId);
        });
    });
});