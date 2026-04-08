const alumnos = {
    props: ['forms'],
    data() {
        return {
            alumno: {
                idAlumno: 0, codigo: '', nombre: '', direccion: '', municipio: '', 
                departamento: '', email: '', telefono: '', fechaNac: '', sexo: 'Masculino', 
                estado: 'Activo'
            },
            accion: 'nuevo',
            idAlumno: 0 
        }
    },
    methods: {
        buscarAlumno() {
            this.forms.busqueda_alumnos.mostrar = !this.forms.busqueda_alumnos.mostrar;
            this.$emit('buscar'); 
        },
        modificarAlumno(alumno) {
            this.accion = 'modificar';
            this.idAlumno = alumno.idAlumno;
            this.alumno = { ...alumno }; 
        },
        async guardarAlumno() {
            let datos = { ...this.alumno };
            if (!datos.estado) datos.estado = 'Activo';

            try {
                if (this.accion === 'nuevo') {
                    // 1. Validar si el código ya existe con SQLite
                    let sqlCheck = `SELECT COUNT(*) as cuenta FROM alumnos WHERE codigo = ?`;
                    let res = window.ejecutarSQL(sqlCheck, [datos.codigo]);
                    
                    if (res.length > 0 && res[0].cuenta > 0) {
                        return Swal.fire('Error', 'El código ya existe: ' + datos.codigo, 'error');
                    }

                    // 2. Insertar en SQLite
                    let sqlInsert = `INSERT INTO alumnos (codigo, nombre, direccion, municipio, departamento, email, telefono, fechaNac, sexo, estado) 
                                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
                    let parametros = [datos.codigo, datos.nombre, datos.direccion, datos.municipio, datos.departamento, datos.email, datos.telefono, datos.fechaNac, datos.sexo, datos.estado];
                    
                    window.ejecutarSQL(sqlInsert, parametros);
                    
                    Swal.fire({ title: '¡Registrado!', text: 'Alumno registrado con éxito.', icon: 'success', timer: 1500, showConfirmButton: false });
                } else {
                    // 3. Modificar en SQLite
                    let sqlUpdate = `UPDATE alumnos SET nombre=?, direccion=?, municipio=?, departamento=?, email=?, telefono=?, fechaNac=?, sexo=?, estado=? WHERE codigo=?`;
                    let parametros = [datos.nombre, datos.direccion, datos.municipio, datos.departamento, datos.email, datos.telefono, datos.fechaNac, datos.sexo, datos.estado, datos.codigo];
                    
                    window.ejecutarSQL(sqlUpdate, parametros);
                    
                    Swal.fire({ title: '¡Actualizado!', text: 'Datos del alumno actualizados.', icon: 'success', timer: 1500, showConfirmButton: false });
                }
                
                this.limpiarFormulario();
                this.buscarAlumno(); 
                
            } catch (error) {
                console.error(error);
                Swal.fire('Error', 'Ocurrió un problema guardando en la BD', 'error');
            }
        },
        limpiarFormulario() {
            this.accion = 'nuevo';
            this.idAlumno = 0;
            this.alumno = {
                idAlumno: 0, codigo: '', nombre: '', direccion: '', municipio: '', 
                departamento: '', email: '', telefono: '', fechaNac: '', sexo: 'Masculino', 
                estado: 'Activo'
            };
        }
    },
    template: `
        <div class="row justify-content-center">
            <div class="col-md-8">
                <form @submit.prevent="guardarAlumno" @reset.prevent="limpiarFormulario">
                    <div class="card card-custom">
                        <div class="card-header-custom text-center">REGISTRO DE ALUMNO</div>
                        <div class="card-body p-4">
                            <div class="row g-3">
                                <div class="col-md-6"><label class="form-label-custom">CÓDIGO:</label><input required v-model="alumno.codigo" type="text" class="form-control" :disabled="accion === 'modificar'"></div>
                                <div class="col-md-6"><label class="form-label-custom">NOMBRE:</label><input required v-model="alumno.nombre" type="text" class="form-control"></div>
                                <div class="col-12"><label class="form-label-custom">DIRECCIÓN:</label><input required v-model="alumno.direccion" type="text" class="form-control"></div>
                                <div class="col-md-6"><label class="form-label-custom">MUNICIPIO:</label><input required v-model="alumno.municipio" type="text" class="form-control"></div>
                                <div class="col-md-6"><label class="form-label-custom">DEPTO:</label><input required v-model="alumno.departamento" type="text" class="form-control"></div>
                                <div class="col-md-6"><label class="form-label-custom">EMAIL:</label><input required v-model="alumno.email" type="email" class="form-control"></div>
                                <div class="col-md-6"><label class="form-label-custom">TELÉFONO:</label><input required v-model="alumno.telefono" type="text" class="form-control"></div>
                                <div class="col-md-6"><label class="form-label-custom">FECHA NAC:</label><input required v-model="alumno.fechaNac" type="date" class="form-control"></div>
                                <div class="col-md-6"><label class="form-label-custom">SEXO:</label>
                                    <select v-model="alumno.sexo" class="form-select"><option>Masculino</option><option>Femenino</option></select>
                                </div>
                            </div>
                        </div>
                        <div class="card-footer text-center bg-white border-0 pb-3">
                            <button type="submit" class="btn btn-primary btn-custom">GUARDAR</button>
                            <button type="reset" class="btn btn-warning btn-custom">NUEVO</button>
                            <button type="button" @click="buscarAlumno" class="btn btn-success btn-custom">BUSCAR</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    `
};