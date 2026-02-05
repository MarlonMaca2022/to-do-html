const input = document.getElementById('ingresar-tarea');
const boton = document.querySelector('button');
const listaDeTareas = document.getElementById('lista-de-tareas');

function agregarTarea() {
    if (input.value) {
        let tareanueva = document.createElement('div');
        tareanueva.classList.add('tarea');

        let textoTarea = document.createElement('p');
        textoTarea.innerText = input.value;
        tareanueva.appendChild(textoTarea);

        let iconos = document.createElement('div');
        iconos.classList.add('iconos');
        tareanueva.appendChild(iconos);

        let iconoEditar = document.createElement('i');
        iconoEditar.classList.add('bi','bi-pencil-fill', 'icono-editar');
        iconoEditar.addEventListener('click', editarTarea);

        let iconoCompletar = document.createElement('i');
        iconoCompletar.classList.add('bi','bi-check-circle-fill', 'icono-completar');
        iconoCompletar.addEventListener('click', completarTarea);
        
        let iconoEliminar = document.createElement('i');
        iconoEliminar.classList.add('bi','bi-trash3-fill', 'icono-eliminar');
        iconoEliminar.addEventListener('click', eliminarTarea);

       iconos.append(iconoEditar,iconoCompletar, iconoEliminar);

       listaDeTareas.appendChild(tareanueva);
    }
    else {
        alert('Por favor ingresa una tarea');
    }
}

function completarTarea(event) {
    const tarea = event.target.closest('.tarea');
    tarea.classList.toggle('completada');
}

function eliminarTarea(event) {
    const tarea = event.target.closest('.tarea');
    tarea.remove();
}

function editarTarea(event) {
    const tarea = event.target.closest('.tarea');
    const textoTarea = tarea.querySelector('p');
    const textoActual = textoTarea.innerText;
    
    const inputEditar = document.createElement('input');
    inputEditar.type = 'text';
    inputEditar.value = textoActual;
    inputEditar.classList.add('input-editar');
    
    textoTarea.replaceWith(inputEditar);
    inputEditar.focus();
    inputEditar.select();
    
    function guardarEdicion() {
        const nuevoTexto = inputEditar.value.trim();
        
        if (nuevoTexto) {
            const nuevoParrafo = document.createElement('p');
            nuevoParrafo.innerText = nuevoTexto;
            inputEditar.replaceWith(nuevoParrafo);
        } else {
            alert('La tarea no puede estar vacía');
            inputEditar.focus();
        }
    }
    
    inputEditar.addEventListener('blur', guardarEdicion);
    inputEditar.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            guardarEdicion();
        } else if (event.key === 'Escape') {
            const nuevoParrafo = document.createElement('p');
            nuevoParrafo.innerText = textoActual;
            inputEditar.replaceWith(nuevoParrafo);
        }
    });
}

boton.addEventListener('click', agregarTarea);
input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        agregarTarea();
    }
});
