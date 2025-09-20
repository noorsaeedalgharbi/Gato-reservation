/* ===== Main JavaScript File for Cake Bakery Website ===== */

$(document).ready(function() {
    // Initialize all functions when document is ready
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupFormValidation();
    setupModals();
    setupToastNotifications();
    setupPasswordToggle();
    setupDateRestrictions();
    setupAnimations();
}

// ===== FORM VALIDATION =====
function setupFormValidation() {
    // Login Form Validation
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        if (validateLoginForm()) {
            showToast('تم تسجيل الدخول بنجاح!', 'success');
            // Redirect to main page after successful login
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }
    });

    // Booking Form Validation
    $('#bookingForm').on('submit', function(e) {
        e.preventDefault();
        if (validateBookingForm()) {
            showToast('تم حجز الطلب بنجاح! سنتواصل معك قريباً', 'success');
            // Reset form
            this.reset();
        }
    });

    // Contact Form Validation
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        if (validateContactForm()) {
            showToast('تم إرسال رسالتك بنجاح!', 'success');
            // Reset form
            this.reset();
        }
    });

    // Register Form Validation
    $('#registerForm').on('submit', function(e) {
        e.preventDefault();
        if (validateRegisterForm()) {
            showToast('تم إنشاء الحساب بنجاح!', 'success');
            // Close modal and reset form
            $('#registerModal').modal('hide');
            this.reset();
        }
    });

    // Forgot Password Form Validation
    $('#forgotPasswordForm').on('submit', function(e) {
        e.preventDefault();
        if (validateForgotPasswordForm()) {
            showToast('تم إرسال رابط إعادة تعيين كلمة المرور!', 'success');
            // Close modal and reset form
            $('#forgotPasswordModal').modal('hide');
            this.reset();
        }
    });
}

// ===== VALIDATION FUNCTIONS =====
function validateLoginForm() {
    let isValid = true;
    const email = $('#loginEmail').val();
    const password = $('#loginPassword').val();

    // Email validation
    if (!isValidEmail(email)) {
        showFieldError('#loginEmail', 'يرجى إدخال بريد إلكتروني صحيح');
        isValid = false;
    } else {
        clearFieldError('#loginEmail');
    }

    // Password validation
    if (password.length < 6) {
        showFieldError('#loginPassword', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        isValid = false;
    } else {
        clearFieldError('#loginPassword');
    }

    return isValid;
}

function validateBookingForm() {
    let isValid = true;
    const requiredFields = ['#cakeType', '#cakeSize', '#customerName', '#phone', '#address', '#deliveryDate', '#deliveryTime'];
    
    requiredFields.forEach(field => {
        if (!$(field).val()) {
            showFieldError(field, 'هذا الحقل مطلوب');
            isValid = false;
        } else {
            clearFieldError(field);
        }
    });

    // Phone validation
    const phone = $('#phone').val();
    if (phone && !isValidPhone(phone)) {
        showFieldError('#phone', 'يرجى إدخال رقم هاتف صحيح');
        isValid = false;
    }

    // Email validation (if provided)
    const email = $('#email').val();
    if (email && !isValidEmail(email)) {
        showFieldError('#email', 'يرجى إدخال بريد إلكتروني صحيح');
        isValid = false;
    }

    return isValid;
}

function validateContactForm() {
    let isValid = true;
    const name = $('#contactName').val();
    const email = $('#contactEmail').val();
    const subject = $('#contactSubject').val();
    const message = $('#contactMessage').val();

    // Name validation
    if (!name) {
        showFieldError('#contactName', 'يرجى إدخال الاسم');
        isValid = false;
    } else {
        clearFieldError('#contactName');
    }

    // Email validation
    if (!isValidEmail(email)) {
        showFieldError('#contactEmail', 'يرجى إدخال بريد إلكتروني صحيح');
        isValid = false;
    } else {
        clearFieldError('#contactEmail');
    }

    // Subject validation
    if (!subject) {
        showFieldError('#contactSubject', 'يرجى اختيار الموضوع');
        isValid = false;
    } else {
        clearFieldError('#contactSubject');
    }

    // Message validation
    if (!message || message.length < 10) {
        showFieldError('#contactMessage', 'يرجى كتابة رسالة مناسبة');
        isValid = false;
    } else {
        clearFieldError('#contactMessage');
    }

    return isValid;
}

function validateRegisterForm() {
    let isValid = true;
    const name = $('#registerName').val();
    const email = $('#registerEmail').val();
    const phone = $('#registerPhone').val();
    const password = $('#registerPassword').val();
    const confirmPassword = $('#confirmPassword').val();

    // Name validation
    if (!name || name.length < 2) {
        showFieldError('#registerName', 'يرجى إدخال اسم صحيح');
        isValid = false;
    } else {
        clearFieldError('#registerName');
    }

    // Email validation
    if (!isValidEmail(email)) {
        showFieldError('#registerEmail', 'يرجى إدخال بريد إلكتروني صحيح');
        isValid = false;
    } else {
        clearFieldError('#registerEmail');
    }

    // Phone validation
    if (!isValidPhone(phone)) {
        showFieldError('#registerPhone', 'يرجى إدخال رقم هاتف صحيح');
        isValid = false;
    } else {
        clearFieldError('#registerPhone');
    }

    // Password validation
    if (password.length < 6) {
        showFieldError('#registerPassword', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
        isValid = false;
    } else {
        clearFieldError('#registerPassword');
    }

    // Confirm password validation
    if (password !== confirmPassword) {
        showFieldError('#confirmPassword', 'كلمة المرور غير متطابقة');
        isValid = false;
    } else {
        clearFieldError('#confirmPassword');
    }

    return isValid;
}

function validateForgotPasswordForm() {
    let isValid = true;
    const email = $('#forgotEmail').val();

    if (!isValidEmail(email)) {
        showFieldError('#forgotEmail', 'يرجى إدخال بريد إلكتروني صحيح');
        isValid = false;
    } else {
        clearFieldError('#forgotEmail');
    }

    return isValid;
}

// ===== HELPER FUNCTIONS =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^(\+966|0)?[5-9][0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function showFieldError(field, message) {
    $(field).addClass('is-invalid');
    $(field).siblings('.invalid-feedback').text(message);
}

function clearFieldError(field) {
    $(field).removeClass('is-invalid');
    $(field).siblings('.invalid-feedback').text('');
}

// ===== MODAL FUNCTIONS =====
function setupModals() {
    // Booking Modal
    window.openBookingModal = function(cakeType) {
        $('#cakeType').val(cakeType);
        $('#bookingModal').modal('show');
    };

    // Register Modal
    window.showRegisterModal = function() {
        $('#registerModal').modal('show');
    };

    // Forgot Password Modal
    window.showForgotPasswordModal = function() {
        $('#forgotPasswordModal').modal('show');
    };

    // Submit Register
    window.submitRegister = function() {
        if (validateRegisterForm()) {
            showToast('تم إنشاء الحساب بنجاح!', 'success');
            $('#registerModal').modal('hide');
            $('#registerForm')[0].reset();
        }
    };

    // Submit Forgot Password
    window.submitForgotPassword = function() {
        if (validateForgotPasswordForm()) {
            showToast('تم إرسال رابط إعادة تعيين كلمة المرور!', 'success');
            $('#forgotPasswordModal').modal('hide');
            $('#forgotPasswordForm')[0].reset();
        }
    };

    // Submit Booking
    window.submitBooking = function() {
        if (validateBookingForm()) {
            showToast('تم حجز الطلب بنجاح!', 'success');
            $('#bookingModal').modal('hide');
            $('#bookingForm')[0].reset();
        }
    };
}

// ===== TOAST NOTIFICATIONS =====
function setupToastNotifications() {
    // Create toast container if it doesn't exist
    if ($('.toast-container').length === 0) {
        $('body').append('<div class="toast-container position-fixed top-0 end-0 p-3"></div>');
    }
}

function showToast(message, type = 'info') {
    const toastId = 'toast-' + Date.now();
    const iconClass = getToastIcon(type);
    const bgClass = getToastBgClass(type);
    
    const toastHtml = `
        <div id="${toastId}" class="toast ${bgClass} text-white" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-header ${bgClass} text-white border-0">
                <i class="${iconClass} me-2"></i>
                <strong class="me-auto">إشعار</strong>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;
    
    $('.toast-container').append(toastHtml);
    
    const toastElement = new bootstrap.Toast(document.getElementById(toastId), {
        autohide: true,
        delay: 3000
    });
    
    toastElement.show();
    
    // Remove toast element after it's hidden
    $(`#${toastId}`).on('hidden.bs.toast', function() {
        $(this).remove();
    });
}

function getToastIcon(type) {
    const icons = {
        'success': 'fas fa-check-circle',
        'error': 'fas fa-exclamation-circle',
        'warning': 'fas fa-exclamation-triangle',
        'info': 'fas fa-info-circle'
    };
    return icons[type] || icons['info'];
}

function getToastBgClass(type) {
    const classes = {
        'success': 'bg-success',
        'error': 'bg-danger',
        'warning': 'bg-warning',
        'info': 'bg-info'
    };
    return classes[type] || classes['info'];
}

// ===== PASSWORD TOGGLE =====
function setupPasswordToggle() {
    $('#togglePassword').on('click', function() {
        const passwordField = $('#loginPassword');
        const icon = $(this).find('i');
        
        if (passwordField.attr('type') === 'password') {
            passwordField.attr('type', 'text');
            icon.removeClass('fa-eye').addClass('fa-eye-slash');
        } else {
            passwordField.attr('type', 'password');
            icon.removeClass('fa-eye-slash').addClass('fa-eye');
        }
    });
}

// ===== DATE RESTRICTIONS =====
function setupDateRestrictions() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    $('#deliveryDate').attr('min', today);
    
    // Set maximum date to 30 days from today
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 30);
    $('#deliveryDate').attr('max', maxDate.toISOString().split('T')[0]);
}

// ===== ANIMATIONS =====
function setupAnimations() {
    // Fade in animation for cards
    $('.card').each(function(index) {
        $(this).css('animation-delay', (index * 0.1) + 's');
        $(this).addClass('fade-in');
    });
    
    // Hover effects for buttons
    $('.btn').hover(
        function() {
            $(this).addClass('shadow-lg');
        },
        function() {
            $(this).removeClass('shadow-lg');
        }
    );
}

// ===== AJAX FUNCTIONS =====
function loadCakeDetails(cakeId) {
    // Simulate AJAX call
    showToast('جاري تحميل تفاصيل الكيك...', 'info');
    
    setTimeout(() => {
        showToast('تم تحميل التفاصيل بنجاح!', 'success');
    }, 1000);
}

function submitOrder(orderData) {
    // Simulate AJAX call
    showToast('جاري معالجة الطلب...', 'info');
    
    setTimeout(() => {
        showToast('تم إرسال الطلب بنجاح!', 'success');
    }, 2000);
}

// ===== UTILITY FUNCTIONS =====
function formatPrice(price) {
    return price.toLocaleString('ar-SA') + ' ريال';
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('ar-SA');
}

// ===== SCROLL TO TOP =====
$(window).scroll(function() {
    if ($(this).scrollTop() > 100) {
        if ($('#scrollToTop').length === 0) {
            $('body').append(`
                <button id="scrollToTop" class="btn btn-primary position-fixed bottom-0 end-0 m-3 rounded-circle" 
                        style="width: 50px; height: 50px; z-index: 1000;">
                    <i class="fas fa-arrow-up"></i>
                </button>
            `);
        }
    } else {
        $('#scrollToTop').remove();
    }
});

$(document).on('click', '#scrollToTop', function() {
    $('html, body').animate({scrollTop: 0}, 500);
});

// ===== LOADING STATES =====
function showLoading(element) {
    $(element).prop('disabled', true);
    $(element).html('<span class="spinner me-2"></span>جاري التحميل...');
}

function hideLoading(element, originalText) {
    $(element).prop('disabled', false);
    $(element).html(originalText);
}

// ===== FORM RESET =====
function resetForm(formId) {
    $(`#${formId}`)[0].reset();
    $(`#${formId} .is-invalid`).removeClass('is-invalid');
    $(`#${formId} .invalid-feedback`).text('');
}

// ===== CONSOLE LOG FOR DEBUGGING =====
console.log('Cake Bakery Website - JavaScript Loaded Successfully!');
