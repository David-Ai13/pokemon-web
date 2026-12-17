/* Plugin 2: Magnific Popup
   Amplia la imagen de cada Pokemon de la Pokedex en una ventana emergente
   y permite pasar de una imagen a otra con las flechas. */
$(document).ready(function () {
    $('.galeria-pokemon').magnificPopup({
        delegate: 'a.popup',
        type: 'image',
        gallery: { enabled: true }
    });
});
