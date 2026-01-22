// Definimos la clase GestorUsuarios
class GestorUsuarios {
    constructor() {
        this.usuarios = []; // Aquí guardaremos los datos
        this.url = 'https://jsonplaceholder.typicode.com/users';

        // Llamamos al método para cargar datos apenas se crea la clase
        this.cargarDatos();
    }

    // Método para pedir datos con XMLHttpRequest (Requerimiento)
    cargarDatos() {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', this.url, true);

        // Cuando la carga termina exitosamente
        xhr.onload = () => {
            if (xhr.status === 200) {
                // Convertimos el texto recibido a un array de objetos JavaScript
                this.usuarios = JSON.parse(xhr.responseText);
                console.log('Datos cargados:', this.usuarios);
                document.getElementById('resultado').innerText = "Datos cargados correctamente. ¡Listo para usar!";
            } else {
                console.error('Error al cargar datos');
            }
        };

        xhr.send(); // Enviamos la solicitud
    }

    // 1. Listar nombres de todos los usuarios
    listarNombres() {
        console.clear();
        console.log("--- LISTA DE NOMBRES ---");

        let textoSalida = "--- LISTA DE NOMBRES ---\n";

        this.usuarios.forEach(usuario => {
            console.log(usuario.name);
            textoSalida += usuario.name + "\n";
        });

        // Mostramos en la página también
        document.getElementById('resultado').innerText = textoSalida;
    }

    // 2. Info Básica por Prompt
    mostrarInfoBasica() {
        console.clear();
        const nombreBusqueda = prompt("Ingrese el nombre del usuario:");

        // Buscamos el usuario (ignoramos mayúsculas/minúsculas)
        const usuarioEncontrado = this.usuarios.find(user =>
            user.name.toLowerCase().includes(nombreBusqueda.toLowerCase())
        );

        if (usuarioEncontrado) {
            console.log("--- INFO BÁSICA ---");
            console.log(`Username: ${usuarioEncontrado.username}`);
            console.log(`Email: ${usuarioEncontrado.email}`);

            // Mostrar en pantalla
            document.getElementById('resultado').innerText =
                `Encontrado:\nUsername: ${usuarioEncontrado.username}\nEmail: ${usuarioEncontrado.email}`;
        } else {
            console.warn("Usuario no encontrado");
            alert("Usuario no encontrado");
        }
    }

    // 3. Dirección por Prompt
    mostrarDireccion() {
        console.clear();
        const nombreBusqueda = prompt("Ingrese el nombre para ver su dirección:");

        const usuarioEncontrado = this.usuarios.find(user =>
            user.name.toLowerCase().includes(nombreBusqueda.toLowerCase())
        );

        if (usuarioEncontrado) {
            console.log("--- DIRECCIÓN ---");
            console.log(usuarioEncontrado.address);

            // Convertimos el objeto dirección a texto para mostrarlo
            const direccionTexto = JSON.stringify(usuarioEncontrado.address, null, 2);
            document.getElementById('resultado').innerText =
                `Dirección de ${usuarioEncontrado.name}:\n${direccionTexto}`;
        } else {
            alert("Usuario no encontrado");
        }
    }

    // 4. Info Avanzada por Prompt
    mostrarInfoAvanzada() {
        console.clear();
        const nombreBusqueda = prompt("Ingrese nombre para info avanzada:");

        const usuarioEncontrado = this.usuarios.find(user =>
            user.name.toLowerCase().includes(nombreBusqueda.toLowerCase())
        );

        if (usuarioEncontrado) {
            console.log("--- INFO AVANZADA ---");
            console.log(usuarioEncontrado.phone);
            console.log(usuarioEncontrado.website);
            console.log(usuarioEncontrado.company);

            const texto = `
Teléfono: ${usuarioEncontrado.phone}
Sitio Web: ${usuarioEncontrado.website}
Compañía: ${usuarioEncontrado.company.name}
Frase: ${usuarioEncontrado.company.catchPhrase}
            `;
            document.getElementById('resultado').innerText = texto;
        } else {
            alert("Usuario no encontrado");
        }
    }

    // 5. Listar Compañías
    listarCompanias() {
        console.clear();
        console.log("--- COMPAÑÍAS ---");

        let textoSalida = "--- COMPAÑÍAS ---\n";

        this.usuarios.forEach(user => {
            console.log(`${user.company.name}: ${user.company.catchPhrase}`);
            textoSalida += `Compañía: ${user.company.name}\nFrase: "${user.company.catchPhrase}"\n\n`;
        });

        document.getElementById('resultado').innerText = textoSalida;
    }

    // 6. Ordenar Alfabéticamente (Solo nombres)
    listarOrdenados() {
        console.clear();
        console.log("--- ORDENADOS ALFABÉTICAMENTE ---");

        // Creamos copia para no desordenar el original
        const copiaUsuarios = [...this.usuarios];

        // Ordenamos
        copiaUsuarios.sort((a, b) => {
            if (a.name > b.name) return 1;
            if (a.name < b.name) return -1;
            return 0;
        });

        let textoSalida = "--- ORDENADOS ---\n";
        copiaUsuarios.forEach(user => {
            console.log(user.name);
            textoSalida += user.name + "\n";
        });

        document.getElementById('resultado').innerText = textoSalida;
    }
}

// Creamos la instancia de la clase
const app = new GestorUsuarios();

// Asignamos los botones a los métodos de la clase
document.getElementById('btnLista').addEventListener('click', () => {
    app.listarNombres();
});

document.getElementById('btnInfoBasica').addEventListener('click', () => {
    app.mostrarInfoBasica();
});

document.getElementById('btnDireccion').addEventListener('click', () => {
    app.mostrarDireccion();
});

document.getElementById('btnInfoAvanzada').addEventListener('click', () => {
    app.mostrarInfoAvanzada();
});

document.getElementById('btnCompanias').addEventListener('click', () => {
    app.listarCompanias();
});

document.getElementById('btnOrdenar').addEventListener('click', () => {
    app.listarOrdenados();
});
