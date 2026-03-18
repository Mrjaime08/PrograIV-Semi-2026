const { createApp } = Vue;

createApp({
    components: {
        dashboard, 
        alumnos, busqueda_alumnos,
        materias, busqueda_materias,
        matriculas, busqueda_matriculas,
        inscripciones, busqueda_inscripciones,
        docentes, busqueda_docentes,
        autores, busqueda_autores,
        libros, busqueda_libros,  
        login, panel_admin
    },
    data() {
        return {
            // ¡Pase VIP activado! Entras directo sin login.
            estaAutenticado: true, 
            usuarioActual: { email: 'jaime@admin.com', rol: 'superadmin' },    
            forms: {
                dashboard: { mostrar: true }, // Muestra el inicio por defecto
                alumnos: { mostrar: false },
                busqueda_alumnos: { mostrar: false },
                materias: { mostrar: false },
                busqueda_materias: { mostrar: false },
                matriculas: { mostrar: false },
                busqueda_matriculas: { mostrar: false },
                inscripciones: { mostrar: false },
                busqueda_inscripciones: { mostrar: false },
                docentes: { mostrar: false },
                busqueda_docentes: { mostrar: false },
                autores: { mostrar: false },             
                busqueda_autores: { mostrar: false },    
                libros: { mostrar: false },              
                busqueda_libros: { mostrar: false },     
                panel_admin: { mostrar: false }
            }
        }
    },
    methods: {
        iniciarSesion(usuario) {
            this.estaAutenticado = true;
            this.usuarioActual = usuario;
            this.abrirVentana('dashboard');
        },
        async cerrarSesion() {
            const result = await Swal.fire({
                title: '¿Cerrar Sesión?',
                text: '¿Estás seguro de que deseas salir del sistema?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#6c757d',
                confirmButtonText: '<i class="bi bi-box-arrow-right"></i> Sí, salir',
                cancelButtonText: 'Cancelar'
            });

            if (result.isConfirmed) {
                Swal.fire({
                    title: 'Sesión Cerrada',
                    text: 'Has salido del sistema de forma segura.',
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false
                });

                this.estaAutenticado = false;
                this.usuarioActual = null;
                Object.keys(this.forms).forEach(key => {
                    this.forms[key].mostrar = false;
                });
            }
        },
        abrirVentana(ventana) {
            Object.keys(this.forms).forEach(key => {
                this.forms[key].mostrar = false;
            });
            this.forms[ventana].mostrar = true;
        },
        buscar(ventana, metodo) {
            if(this.$refs[ventana]){
                this.$refs[ventana][metodo]();
            }
        },
        modificar(ventana, metodo, data) {
            if(this.$refs[ventana]){
                this.$refs[ventana][metodo](data);
            }
        }
    }
}).mount("#app");