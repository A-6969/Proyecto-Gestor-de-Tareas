# Proyecto: Gestor de Tareas

En este proyecto desarrollé una aplicación web que permite organizar tareas personales. Este tipo de herramienta es útil en la vida diaria, ya que ayuda a anotar tareas pendientes y establecer su nivel de prioridad. Además te permite editar, completar o eliminarlas. 

Para la realización de este trabajo se utilizaron los lenguajes **HTML, CSS y JavaScript**, los cuales permitieron desarrollar tanto la estructura, el diseño y la funcionalidad de la aplicación.

---

La aplicación permite al usuario agregar tareas mediante un formulario donde se ingresan datos como el título, la descripción, la fecha de vencimiento y la prioridad.

Las tareas aparecen en una lista, donde el usuario puede marcarlas como completadas, editarlas o eliminarlas. Además, la información se guarda en el navegador utilizando **localStorage**, lo que permite que las tareas permanezcan guardadas aunque se recargue la página.

---

Antes de comenzar con este proyecto, se analizó los criterios que se tenían que cubrir, los cuales consistían en desarrollar una aplicación web que permitiera gestionar tareas personales con los siguientes requerimientos:

- Configurar la estructura de HTML     
- Enlazar correctamente los archivos CSS y JavaScript  
- Programar la captura de datos y validaciones en JS usando el DOM  
- Crear los objetos de las tareas y guardarlos en localStorage  
- Añadir acciones a cada tarea (completar, editar y eliminar)  
- Mejorar la interfaz con CSS  

---

Primero comencé agregando la estructura básica que lleva el HTML, utilizando las etiquetas fundamentales como `<html>`, `<head>` y `<body>`. Después realicé el enlace con el archivo CSS.

Más adelante agregué el título principal y una pequeña descripción. Posteriormente planifiqué los elementos que debía contener el formulario (título, descripción, fecha, prioridad y botón guardar).

Para esto me basé en trabajos realizados en clase donde utilizamos formularios, lo cual me ayudó a identificar qué componentes debía incluir. En este punto me di cuenta de la importancia del atributo **id**, ya que gracias a este se pueden identificar y manipular los elementos desde JavaScript.

También es importante mencionar el uso del botón con `type="submit"`, ahora, ¿porqué "submit" y no "button"?, la respuesta es porque "submit" es para permitir el envío del formulario, y "button" no lo realizaría automáticamente.

Después agregué un `<div>` muy importante, el cual funciona como contenedor de las tareas. Este permite que JavaScript inserte dinámicamente el contenido utilizando el DOM. Sin este elemento, no sería posible visualizar las tareas en la página.

---

Para comenzar a trabajar con JavaScript, primero identifiqué los elementos con los que iba a ocupar, principalmente el formulario. Esto se realizó utilizando el DOM (**Document Object Model**), el cual es la representación del arbol de nodos del HTML y permite modificar, crear o eliminar elementos.

Posteriormente definí lo que ocurre cuando el usuario da clic en el botón de guardar. Después capturé los datos del formulario escribiendo sus **id**, así como los elementos donde se muestran los errores.

Luego implementé las validaciones, donde se verifica que los campos no estén vacíos. En caso de que no se cumpla alguna condición, se muestra un mensaje de error, y en caso contrario se permite continuar.

En la parte de la fecha, recordé que uno de los requerimientos indicaba que no podía ser anterior a la actual, por lo que investigué cómo obtener la fecha actual en JavaScript, y gracias a ello es como pude terminar la fecha.

Después de validar los datos, cree el objeto **tarea**, el cual contiene toda la información ingresada. Este objeto se guarda en **localStorage**, que es una forma de almacenamiento en el navegador que permite conservar los datos incluso después de recargar la página.

Más adelante utilicé `innerHTML` para agregar el objeto tarea visualmente. También se agregaron botones para completar, editar y eliminar cada tarea, esto junto con sus funciones.

---

Ahora le daremos la estética a este archivo web para verlo de una manera completamente diferente y atractiva. Para esto nos apoyamos de **CSS (Cascading Style Sheets)**, hojas de estilo en cascada.

Otra cosa que me ayudó mucho fue la página Color Hunt, ya que me dió ideas de colores que podía utilizar en este proyecto, además de combinaciones que se ven bien entre sí, logrando una vista más agradable.

Comencé quitando los estilos predeterminados del navegador, utilizando un pequeño "reset" para tener mayor control del diseño. Después le di un color al fondo, en este caso un tono gris oscuro que me pareció visualmente cómodo.

De esta misma manera trabajé con el título y el texto descriptivo, ajustando su color y alineación para que fueran más visibles.

También le di estilo al formulario, incluyendo los **inputs, textarea y botones**, agregando espacios internos (**padding**), bordes redondeados (**border-radius**) y algunos detalles visuales para mejorar su apariencia.

En los mensajes de error opté por un color blanco, ya que con el rojo se perdía.

En la tarjeta de cada tarea también edité su estilo, definiendo su espacio, margen, bordes y una ligera sombra para que resaltara más en la pantalla.

También definí cómo se vería una tarea cuando está completada, aplicando una clase que le agrega una línea tachada (**text-decoration: line-through**) y cambia su apariencia.

De igual manera trabajé con los botones, agregando efectos cuando el usuario pasa el cursor (**hover**) para dar una mejor interacción.

Finalmente, se aplicó un diseño **responsivo**, utilizando una media query para que la página se adapte a cualquier tipo de pantalla.

---

Para cerrar este proyecto, puedo decir que me dejó muchas enseñanzas, ya que me permitió reforzar los conocimientos vistos en clase y comprender mejor algunos conceptos clave para el desarrollo de la aplicación.

También considero que la realización de este trabajo fue interesante, ya que aunque en algunos momentos resultó un poco pesado, me ayudó a familiarizarme más con los distintos lenguajes que utilizamos a lo largo del proyecto.

---
**Elaborado por:** José Ángel Reyes Álvarez

**Carrera:** Licencatura en Tecnologías y Sistemas de Información