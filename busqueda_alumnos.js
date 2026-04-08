const busqueda_alumnos = {
    data() {
        return {
            buscar: '',
            alumnos: []
        }
    },
    methods: {
        obtenerAlumnos() {
            try {
                // Leemos directo de SQLite
                let datos = window.ejecutarSQL("SELECT * FROM alumnos");
                if (!datos) datos = []; // Prevenir errores si está vacío

                if (this.buscar && this.buscar.trim() !== '') {
                    let b = this.buscar.toLowerCase();
                    datos = datos.filter(a => 
                        (a.nombre && a.nombre.toLowerCase().includes(b)) || 
                        (a.codigo && a.codigo.toLowerCase().includes(b))
                    );
                }
                this.alumnos = datos;
            } catch (error) {
                console.error("Error cargando alumnos:", error);
                this.alumnos = [];
            }
        },
        modificarAlumno(alumno) {
            this.$emit('modificar', alumno);
        },
        eliminarAlumno(alumno) {
            Swal.fire({
                title: '¿Eliminar alumno?',
                text: `¿Estás seguro de eliminar a ${alumno.nombre}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Sí, eliminar'
            }).then((result) => {
                if (result.isConfirmed) {
                    window.ejecutarSQL("DELETE FROM alumnos WHERE codigo = ?", [alumno.codigo]);
                    this.obtenerAlumnos();
                    Swal.fire('¡Eliminado!', 'Registro borrado con éxito.', 'success');
                }
            });
        }
    },
    template: `
        <div class="card card-custom mt-3">
            <div class="card-header-custom text-center bg-success">BÚSQUEDA DE ALUMNOS</div>
            <div class="card-body">
                <div class="row mb-3">
                    <div class="col-md-12">
                        <input type="text" v-model="buscar" @keyup="obtenerAlumnos" class="form-control" placeholder="Buscar por código o nombre...">
                    </div>
                </div>
                <div class="table-responsive">
                    <table class="table table-striped table-hover table-custom">
                        <thead>
                            <tr>
                                <th>CÓDIGO</th>
                                <th>NOMBRE</th>
                                <th>TELÉFONO</th>
                                <th>MUNICIPIO</th>
                                <th>ACCIONES</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="alumno in alumnos" :key="alumno.codigo">
                                <td>{{ alumno.codigo }}</td>
                                <td>{{ alumno.nombre }}</td>
                                <td>{{ alumno.telefono }}</td>
                                <td>{{ alumno.municipio }}</td>
                                <td>
                                    <button @click="modificarAlumno(alumno)" class="btn btn-sm btn-info me-1"><i class="bi bi-pencil"></i></button>
                                    <button @click="eliminarAlumno(alumno)" class="btn btn-sm btn-danger"><i class="bi bi-trash"></i></button>
                                </td>
                            </tr>
                            <tr v-if="alumnos.length === 0">
                                <td colspan="5" class="text-center">No se encontraron registros.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `
};