/* Plugin 3: SweetAlert2
   Valida el formulario de contacto y muestra un aviso de exito o de error. */
$(document).ready(function () {
    $('#formContacto').on('submit', function (e) {
        e.preventDefault();
        this.classList.add('was-validated'); // activa los estilos de validacion de Bootstrap

        // Si falta algun campo, se avisa y no se envia
        if (!this.checkValidity()) {
            Swal.fire({ icon: 'error', title: 'Faltan datos', text: 'Revisa los campos marcados en rojo.' });
            return;
        }

        // Si todo esta bien, se confirma y se limpia el formulario
        Swal.fire({ icon: 'success', title: '¡Mensaje enviado!', text: 'Gracias por escribirme.' });
        this.reset();
        this.classList.remove('was-validated');
    });
});
