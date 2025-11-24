document.addEventListener('DOMContentLoaded', () => {
    // Inicializar todos los ejercicios al cargar la página
    initEjercicio3();
    initEjercicio4();
    initEjercicio5();
    initEjercicio6();
    initEjercicio7();
    initEjercicio8();
    initEjercicio9();
    initEjercicio10();
    initEjercicio11();
    initEjercicio12();
    initEjercicio13CRUD(); 
    initEjercicio14(); 
    initEjercicio15();
    initEjercicio16();
    // E. 17: Guardar (Asocia el evento de guardar al formulario)
    initEjercicio17();
    initEjercicio18();
    initEjercicio19();
    initEjercicio20();
    initEjercicio21();
    // E. 22: Cargar Perfil (Llama a la función de renderizado al inicio)
    initEjercicio22();
});
// Ejercicio 3
function initEjercicio3() {
    const p = document.getElementById('texto-e3');
    const btn = document.getElementById('btnCambiar-e3');

    btn.addEventListener('click', () => {
        p.textContent = "Texto cambiado";
    });
}

// Ejercicio 4
function initEjercicio4() {
    const p = document.getElementById('texto-e4');
    const btn = document.getElementById('btnAlternar-e4');

    btn.addEventListener('click', () => {
        if (p.textContent === "Texto original") {
            p.textContent = "Texto cambiado";
        } else {
            p.textContent = "Texto original";
        }
    });
}

// Ejercicio 5
function initEjercicio5() {
    const btn = document.getElementById('btnModoOscuro');
    btn.addEventListener('click', () => {
        document.body.classList.toggle('oscuro');
    });
}

// Ejercicio 6
function initEjercicio6() {
    let valor = 0;
    const contadorSpan = document.getElementById('contador-valor');
    const btnSumar = document.getElementById('btnSumar');
    const btnRestar = document.getElementById('btnRestar');
    const mensajeP = document.getElementById('contador-mensaje');

    btnSumar.addEventListener('click', () => {
        valor++;
        contadorSpan.textContent = valor;
        mensajeP.textContent = '';
    });

    btnRestar.addEventListener('click', () => {
        if (valor > 0) {
            valor--;
            contadorSpan.textContent = valor;
            mensajeP.textContent = '';
        } else {
            mensajeP.textContent = '¡El contador no puede bajar de cero!';
        }
    });
}
// Ejercicio 7
function initEjercicio7() {
    const input = document.getElementById('nuevoItem');
    const btnAdd = document.getElementById('btnAddItem');
    const btnBorrar = document.getElementById('btnBorrarUltimo');
    const lista = document.getElementById('listaElementos');

    btnAdd.addEventListener('click', () => {
        const texto = input.value.trim();
        if (texto) {
            const li = document.createElement('li');
            li.textContent = texto;
            lista.appendChild(li);
            input.value = ''; 
        }
    });

    btnBorrar.addEventListener('click', () => {
        if (lista.lastElementChild) {
            lista.removeChild(lista.lastElementChild);
        }
    });
}
// Ejercicio 8
function initEjercicio8() {
    const form = document.getElementById('formValidacion');

    const limpiarErrores = () => {
        document.getElementById('error-nombre').innerHTML = '';
        document.getElementById('error-correo').innerHTML = '';
    };

    const mostrarError = (idContenedor, mensaje) => {
        const errorSpan = document.createElement('span');
        errorSpan.textContent = mensaje;
        errorSpan.className = 'error-msg';
        document.getElementById(idContenedor).appendChild(errorSpan);
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        limpiarErrores();
        let valido = true;

        const nombre = document.getElementById('nombre-e8').value.trim();
        const correo = document.getElementById('correo-e8').value.trim();

        if (nombre === "") {
            mostrarError('error-nombre', 'El nombre es obligatorio.');
            valido = false;
        }

        if (correo === "") {
            mostrarError('error-correo', 'El correo es obligatorio.');
            valido = false;
        }

        if (valido) {
            alert('Formulario validado correctamente.');
            form.reset();
        }
    });
}
// Ejercicio 9
function initEjercicio9() {
    const principal = document.getElementById('imagen-principal');
    const miniaturas = document.querySelectorAll('.miniatura');

    miniaturas.forEach(miniatura => {
        miniatura.addEventListener('click', (e) => {
            const newSrc = e.target.getAttribute('data-full-src');
            principal.src = newSrc;
        });
    });
}
// Ejercicio 10
function initEjercicio10() {
    const productos = [
        { nombre: "Laptop", precio: 3500 },
        { nombre: "Mouse", precio: 80 },
    ];
    
    document.getElementById('btnGenerarTabla').addEventListener('click', () => {
        const contenedor = document.getElementById('contenedorTabla');
        contenedor.innerHTML = ''; 
        const tabla = document.createElement('table');
        tabla.style.borderCollapse = 'collapse';
        const thead = tabla.createTHead();
        const headerRow = thead.insertRow();
        ['Nombre', 'Precio (S/.)'].forEach(text => {
            let th = document.createElement('th');
            th.textContent = text;
            headerRow.appendChild(th);
        });
        const tbody = tabla.createTBody();
        productos.forEach(producto => {
            const row = tbody.insertRow();
            row.insertCell().textContent = producto.nombre;
            row.insertCell().textContent = producto.precio;
        });
        
        contenedor.appendChild(tabla);
    });
}

// Ejercicio 11
function initEjercicio11() {
    const lista = document.getElementById('listaDelegada');

    lista.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            e.target.remove();
        }
    });
}

// Ejercicio 12
function initEjercicio12() {
    const cuadrado = document.getElementById('cuadrado');
    document.getElementById('btnMover').addEventListener('click', () => {
        cuadrado.classList.add('mover');
    });
    document.getElementById('btnReiniciar').addEventListener('click', () => {
        cuadrado.classList.remove('mover');
    });
}

// Ejercicio 13
let usuarios = [];
let nextId = 1;

function renderUsuarios() {
    const tbody = document.getElementById('cuerpoTablaCRUD');
    tbody.innerHTML = ''; 

    usuarios.forEach(user => {
        const row = tbody.insertRow();
        row.setAttribute('data-id', user.id); 

        row.insertCell().textContent = user.nombre;
        row.insertCell().textContent = user.edad;

        const cellAcciones = row.insertCell();
        cellAcciones.innerHTML = `
            <button class="btn-editar" data-id="${user.id}">Editar</button>
            <button class="btn-eliminar" data-id="${user.id}">Eliminar</button>
        `;
    });
}

function initEjercicio13CRUD() {
    const form = document.getElementById('formCRUD');
    const tbody = document.getElementById('cuerpoTablaCRUD');

    // C - Crear Usuario
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = document.getElementById('nombreCRUD').value.trim();
        const edad = parseInt(document.getElementById('edadCRUD').value);

        if (nombre && !isNaN(edad)) {
            usuarios.push({ id: nextId++, nombre: nombre, edad: edad });
            form.reset();
            renderUsuarios();
        }
    });
    tbody.addEventListener('click', (e) => {
        const target = e.target;
        const id = parseInt(target.getAttribute('data-id'));

        if (target.classList.contains('btn-eliminar')) {
            usuarios = usuarios.filter(user => user.id !== id);
            renderUsuarios();
        } else if (target.classList.contains('btn-editar')) {
            const userIndex = usuarios.findIndex(user => user.id === id);
            if (userIndex !== -1) {
                const nuevoNombre = prompt("Nuevo nombre:", usuarios[userIndex].nombre);
                const nuevaEdad = prompt("Nueva edad:", usuarios[userIndex].edad);
                
                if (nuevoNombre !== null) usuarios[userIndex].nombre = nuevoNombre;
                if (nuevaEdad !== null && !isNaN(parseInt(nuevaEdad))) usuarios[userIndex].edad = parseInt(nuevaEdad);

                renderUsuarios();
            }
        }
    });
}
// Ejercicio 14
function initEjercicio14() {
    const persona = {
        nombre: "Alice",
        edad: 30,
        ciudad: "Lima"
    };
    const personaJSON = JSON.stringify(persona);
    console.log("E. 14 - Objeto a JSON:", personaJSON);
}
// Ejercicio 15
function initEjercicio15() {
    const cadenaJSON = '{"modelo":"Servidor","fabricante":"HPE","version":3.1}';
    const objetoJS = JSON.parse(cadenaJSON);
    
    document.getElementById('mostrarValorJSON').textContent = 
        `El modelo del dispositivo es: ${objetoJS.modelo} (Fabricado por ${objetoJS.fabricante})`;
}

// Ejercicio 16
function initEjercicio16() {
    document.getElementById('btnGenerarListaJSON').addEventListener('click', () => {
        const productos = [
            { nombre: "Monitor Curvo", precio: 1800 },
            { nombre: "SSD 1TB", precio: 450 },
        ];
        
        const productosJSON = JSON.stringify(productos);
        const productosObj = JSON.parse(productosJSON);
        const ul = document.getElementById('listaProductosJSON');
        ul.innerHTML = '';

        productosObj.forEach(p => {
            const li = document.createElement('li');
            li.textContent = `${p.nombre} - S/. ${p.precio}`;
            ul.appendChild(li);
        });
    });
}

// -- Desarrollo ejercicio 17 y 22
const mostrarPerfil = () => {
    const display = document.getElementById('perfilMostrar');
    const form = document.getElementById('formPerfil');
    const btnLimpiar = document.getElementById('btnLimpiarStorage');
    const perfilGuardado = localStorage.getItem('perfilUsuario');

    if (perfilGuardado) {
        const perfil = JSON.parse(perfilGuardado);
        display.innerHTML = `
            <h3>Perfil (LocalStorage)</h3>
            <p><strong>Nombre:</strong> ${perfil.nombre}</p>
            <p><strong>Edad:</strong> ${perfil.edad}</p>
            <p><strong>Pais:</strong> ${perfil.pais}</p>
        `;
        form.style.display = 'none'; 
        btnLimpiar.style.display = 'block';
    } else {
        display.innerHTML = '<p>No hay perfil guardado. Rellena el formulario.</p>';
        form.style.display = 'block'; 
        btnLimpiar.style.display = 'none';
    }
};

// Ejercicio 17
function initEjercicio17() {
    const form = document.getElementById('formPerfil');
    const btnLimpiar = document.getElementById('btnLimpiarStorage');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const perfil = {
            nombre: document.getElementById('perfilNombre').value,
            edad: parseInt(document.getElementById('perfilEdad').value),
            pais: document.getElementById('perfilPais').value
        };
        localStorage.setItem('perfilUsuario', JSON.stringify(perfil));
        alert('Perfil guardado en LocalStorage.');
        form.reset();
        mostrarPerfil();
    });

    btnLimpiar.addEventListener('click', () => {
        localStorage.removeItem('perfilUsuario');
        alert('Perfil eliminado de LocalStorage.');
        mostrarPerfil();
    });
}

// Ejercicio 22
function initEjercicio22() {
    mostrarPerfil(); 
}

// Ejercicio 18
function initEjercicio18() {
    const librosJSON = `[{"titulo":"Cien Años de Soledad","autor":"Gabriel García Márquez"},{"titulo":"1984","autor":"George Orwell"}]`;

    document.getElementById('btnGenerarTablaLibros').addEventListener('click', () => {
        const librosObj = JSON.parse(librosJSON);
        const contenedor = document.getElementById('contenedorTablaLibros');
        contenedor.innerHTML = '';
        
        const tabla = document.createElement('table');
        const thead = tabla.createTHead();
        const headerRow = thead.insertRow();
        ['Título', 'Autor'].forEach(text => {
            let th = document.createElement('th');
            th.textContent = text;
            headerRow.appendChild(th);
        });

        // Cuerpo
        const tbody = tabla.createTBody();
        librosObj.forEach(libro => {
            const row = tbody.insertRow();
            row.insertCell().textContent = libro.titulo;
            row.insertCell().textContent = libro.autor;
        });

        contenedor.appendChild(tabla);
    });
}

// Ejercicio 19
function initEjercicio19() {
    document.getElementById('btnModificarJSON').addEventListener('click', () => {
        const datosJSON = '{"producto":"Televisor OLED","stock":5,"precio":1200}';
        console.log("E. 19 - JSON Original:", datosJSON);
        
        let objetoJS = JSON.parse(datosJSON); 
        objetoJS.precio = 1150;
        objetoJS.stock = objetoJS.stock + 1;
        
        const jsonActualizado = JSON.stringify(objetoJS);
        
        console.log("E. 19 - JSON Actualizado:", jsonActualizado);
        alert("Revisa la Consola (F12) para ver la modificación de precio.");
    });
}

function initEjercicio20() {
    document.getElementById('btnCapturarNombre').addEventListener('click', () => {
        const nombre = document.getElementById('inputNombreJSON').value;
        const datos = { 
            nombreUsuario: nombre, 
            timestamp: new Date().toISOString() 
        };
        const datosJSON = JSON.stringify(datos);
        console.log("E. 20 - Datos de Usuario a JSON:", datosJSON);
        alert("Datos capturados y mostrados en Consola.");
    });
}
function initEjercicio21() {
    const tareasJSON = `[
        {"titulo":"Terminar Lab 16","completada":true},
        {"titulo":"Subir a GitHub","completada":false},
        {"titulo":"Estudiar Eventos","completada":true}
    ]`;
    const tareasObj = JSON.parse(tareasJSON);
    
    const lista = document.getElementById('listaTareasEstado');
    
    tareasObj.forEach(t => {
        const li = document.createElement('li');
        li.textContent = t.titulo;
        li.style.color = t.completada ? 'green' : 'red';
        li.textContent += t.completada ? ' (Completada)' : ' (Pendiente)';
        
        lista.appendChild(li);
    });
}