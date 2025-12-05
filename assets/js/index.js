$(document).ready(function () {


    $('#contactForm').on('submit', function (event) {
        event.preventDefault();

        const name = $('#name').val().trim();
        const email = $('#email').val().trim();
        const message = $('#message').val().trim();
        const feedback = $('#feedback');

        if (name === '' || email === '' || message === '') {
            feedback.html('Por favor, completa todos los campos antes de enviar.')
                    .css('color', 'red');
        } else {
            feedback.html(`¡Gracias por tu mensaje, ${name}! Nos pondremos en contacto contigo pronto.`)
                    .css('color', 'green');

            $('#contactForm')[0].reset();
        }
    });

    $('a.nav-link').on('click', function (event) {
        const target = $(this).attr('href');

    });

    $('html, body').animate({
                scrollTop: $('#' + target).offset().top
            }, 800);
        }
    );




