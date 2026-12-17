/* Plugin 1: bxSlider
   Crea el carrusel de Pokemon de la pagina de inicio (cambia solo cada 4 segundos). */
$(document).ready(function () {
    $('.bxslider').bxSlider({
        auto: true,
        pause: 4000,
        mode: 'fade',
        adaptiveHeight: true
    });
});
