$(document).ready(function() {
    console.log("MovieHub Engine: Ready to Rock!");

    // ==========================================
    // 1. ВАЛИДАЦИЯ ФОРМЫ (Критерий: Form Validation)
    // ==========================================
    $('#contactForm').on('submit', function(e) {
        e.preventDefault(); // Останавливаем перезагрузку страницы

        let isValid = true;
        
        // Получаем значения полей
        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const pass = $('#password').val();
        const confirm = $('#confirmPassword').val();
        
        // Регулярное выражение для проверки почты
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Валидация Имени
        if (name.length < 3) {
            showError('#name', "Name must be at least 3 characters");
            isValid = false;
        } else {
            showSuccess('#name');
        }

        // Валидация Почты
        if (!emailRegex.test(email)) {
            showError('#email', "Please enter a valid email");
            isValid = false;
        } else {
            showSuccess('#email');
        }

        // Валидация Пароля
        if (pass.length < 6) {
            showError('#password', "Password must be min. 6 symbols");
            isValid = false;
        } else {
            showSuccess('#password');
        }

        // Проверка совпадения паролей (КРИТИЧЕСКИЙ ПУНКТ!)
        if (pass !== confirm || confirm === "") {
            showError('#confirmPassword', "Passwords do not match!");
            isValid = false;
        } else {
            showSuccess('#confirmPassword');
        }

        // Если всё верно
        if (isValid) {
            $('#formMessage')
                .fadeIn() // jQuery Эффект
                .css({'background': '#2ecc71', 'color': '#fff'})
                .text("✅ Success! Your account is created.");
            
            // Очищаем форму через 2 секунды
            setTimeout(() => {
                this.reset();
                $('.input-group').removeClass('success error');
                $('#formMessage').fadeOut();
            }, 2500);
        }
    });

    // Вспомогательные функции для вывода ошибок
    function showError(id, message) {
        const group = $(id).closest('.input-group');
        group.addClass('error').removeClass('success');
        group.find('.error-msg').fadeIn(200).text(message);
    }

    function showSuccess(id) {
        const group = $(id).closest('.input-group');
        group.addClass('success').removeClass('error');
        group.find('.error-msg').fadeOut(100);
    }

    // ==========================================
    // 2. МОДАЛЬНОЕ ОКНО (Критерий: Modal Interaction)
    // ==========================================
    // Если у тебя на других страницах есть id="openModal"
    $('#openModal').click(function() {
        $('#modal').fadeIn(400).css('display', 'flex'); // Используем .fadeIn()
    });

    $('#closeModal').click(function() {
        $('#modal').fadeOut(300); // Используем .fadeOut()
    });

});
















    console.log("Global script loaded");

    // ==========================================
    // 1. SLIDER
    // ==========================================
    let currentSlide = 0;
    const slides = $(".slide");
    const totalSlides = slides.length;

    function showSlide(index) {
        slides.removeClass("active").hide();
        $(slides[index]).addClass("active").fadeIn(400);
    }

    window.nextSlide = function () {
        currentSlide++;
        if (currentSlide >= totalSlides) currentSlide = 0;
        showSlide(currentSlide);
    };

    window.prevSlide = function () {
        currentSlide--;
        if (currentSlide < 0) currentSlide = totalSlides - 1;
        showSlide(currentSlide);
    };

    if (slides.length > 0) showSlide(currentSlide);


   $("#openLogin").click(function () {
    $(".login-modal").fadeIn();
});

$(".close-btn").click(function () {
    $(".login-modal").fadeOut();
});

$(".login-modal").click(function (e) {
    if (e.target === this) {
        $(".login-modal").fadeOut(300);
    }
});

    // ==========================================
    // 3. LOGIN VALIDATION
    // ==========================================
    $(".submit-login").click(function () {

        let email = $("#loginEmail").val().trim();
        let password = $("#loginPassword").val().trim();

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        $(".error-msg").css("color", "red");

        if (email === "" || password === "") {
            $(".error-msg").text("All fields are required!");
            return;
        }

        if (!emailPattern.test(email)) {
            $(".error-msg").text("Invalid email format!");
            return;
        }

        $(".error-msg").css("color", "green")
            .text("Login successful!");

        setTimeout(function () {
            $(".login-modal").fadeOut();
            $("#loginEmail").val("");
            $("#loginPassword").val("");
            $(".error-msg").text("");
        }, 1000);

    });


    // ==========================================
    // 4. FILTER (FIXED)
    // ==========================================
    $(".filter-btn").click(function () {

        let category = $(this).data("category");

        if (category === "all") {
            $(".card").fadeIn(300);
        } else {
            $(".card").each(function () {
                if ($(this).data("category") === category) {
                    $(this).fadeIn(300);
                } else {
                    $(this).fadeOut(200);
                }
            });
        }

    });