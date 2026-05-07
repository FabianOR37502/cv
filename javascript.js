
    // Función para mostrar la certificación
    function mostrarCertificacion(rutaImagen) {
        const modal = document.getElementById('modal');
        const modalImage = document.getElementById('modalImage');
        modalImage.src = rutaImagen;
        modal.style.display = 'block';
    }

    // Función para cerrar el modal
    function cerrarModal() {
        document.getElementById('modal').style.display = 'none';
    }

    // Función para cerrar al hacer clic fuera del modal
    function cerrarModalExterno(event) {
        if (event.target === document.getElementById('modal')) {
            cerrarModal();
        }
    }

    // Cerrar con tecla ESC
    document.addEventListener('keydown', function(event){
        if (event.key === 'Escape') {
            const modal = document.getElementById('modal');
            if (modal.style.display === 'block') {
                cerrarModal();
            }
        }
    });

    

