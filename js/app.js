

    //Obtenemos el formulario 
    const formulario = document.getElementById("formTarea");

    //Evento al enviar formulario 
    if (formulario) {
                   /*.addEventListener: escucha cuando ocurre un evento.
                      En este caso "submit" osea cuando el usuario da clic en guaradar*/
        formulario.addEventListener("submit", function(event){
            event.preventDefault(); //Evita el comportamiento normal del formulario

            /* En esta parte capturamos los datos           .value: Agarra lo que el usuario escribió
            .                                               .trim: Limpia espacios*/
            const titulo = document.getElementById("tarea").value.trim();
            const descripcion = document.getElementById("descripcion").value.trim();
            const fecha = document.getElementById("fecha").value;
            const prioridadSelect = document.getElementById("prioridad");

            const prioridad = prioridadSelect.value;

            // Los elementos de error
            const errorTarea = document.getElementById("errorTarea");
            const errorDescripcion = document.getElementById("errorDescripcion");
            const errorFecha = document.getElementById("errorFecha");

            let valido = true;

            // Las validaciones
            if(titulo === ""){
                errorTarea.textContent = "El título es obligatorio";
                valido = false;
            } else {
                errorTarea.textContent = "";
            }

            if(descripcion === ""){
                errorDescripcion.textContent = "La descripción es obligatoria";
                valido = false;
            } else {
                errorDescripcion.textContent = "";
            }

            //new Date (): Obtiene la fecha actual -- Sat Mar 29 2026 
            //.toISOString(): Convierte la fecha en formato estandar  --  2026-03-29T12:34:56.000Z
            //.slice(0,10): Recorta solo la parte de la fecha  -- 2026-03-29
            const hoy = new Date().toISOString().slice(0, 10);
            if(fecha === "" || fecha < hoy){
                errorFecha.textContent = "La fecha no puede ser anterior a hoy";
                valido = false;
            } else {
                errorFecha.textContent = "";
            }

            if(prioridad === ""){
                valido = false;
                alert("Selecciona una prioridad");
            }
            
            //Si todo está correcto
            if(valido){

                //Entonces creamos el objeto tarea
                const tarea = {
                    id: Date.now(), // ID único
                    titulo,
                    descripcion,
                    fecha,
                    prioridad,
                    completada: false
                };

                //Guardar en localStorage: Memoria del navegador
                let tareas = cargarTareas();
                tareas.push(tarea);
                guardarTareas(tareas);

                //Actualizar pantalla
                renderizarTareas();
                formulario.reset();
            }
        });
    }


    //Guardar tareas
    function guardarTareas(tareas) {
    localStorage.setItem("tareas", JSON.stringify(tareas)); 
}

    //Cargar tareas 
    function cargarTareas() {
        return JSON.parse(localStorage.getItem("tareas")) || [];
    }
    //Mostrar las tareas 
    function renderizarTareas() {
        const lista = document.getElementById("listaTareas");
        

        if (!lista) return;

        lista.innerHTML = "";
        
        const tareas = cargarTareas();

        if (tareas.length > 0) {

            //Recorremos tareas
            tareas.forEach((tarea, index) => {
                lista.innerHTML += `
                    <div class="tarea ${tarea.completada ? "completada" : ""}">
                        <h3>${tarea.titulo}</h3>
                        <p>${tarea.descripcion}</p>
                        <p><strong>Fecha:</strong> ${tarea.fecha}</p>
                        <p><strong>Prioridad:</strong> ${tarea.prioridad}</p>

                        <button onclick="completarTarea(${index})">✅</button>
                        <button onclick="editarTarea(${index})">✏️</button>
                        <button onclick="eliminarTarea(${index})">🗑️</button>
                    </div>
                `;
            });

        } else {
            lista.innerHTML = '<p class="mensaje-vacio">No hay tareas guardadas.</p>';
        }
    }

    //Ejecutar al cargar    
    renderizarTareas();

    // Completar tarea
    window.completarTarea = function(index) {
        let tareas = cargarTareas();
        tareas[index].completada = !tareas[index].completada;
        guardarTareas(tareas);
        renderizarTareas();
    }

    // Editar tarea
    window.editarTarea = function(index) {
        let tareas = cargarTareas();
        const tarea = tareas[index];

        document.getElementById("tarea").value = tarea.titulo;
        document.getElementById("descripcion").value = tarea.descripcion;
        document.getElementById("fecha").value = tarea.fecha;
        document.getElementById("prioridad").value = tarea.prioridad;

        //Eliminar la tarea vieja 
        tareas.splice(index, 1);
        guardarTareas(tareas);

        renderizarTareas();
    }

    // Eliminar tarea
    window.eliminarTarea = function(index) {
        let tareas = cargarTareas();

        if (confirm("¿Seguro que deseas eliminar esta tarea?")) {
            tareas.splice(index, 1);
            guardarTareas(tareas);
            renderizarTareas();
        }
    }