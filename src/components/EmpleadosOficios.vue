<template>
    <div id="div1">
        <h1>Empleados Oficios {{ this.$route.params.oficio.charAt(0).toUpperCase() + this.$route.params.oficio.slice(1).toLowerCase() }}</h1>
        <hr />
        <table v-if="empleados" class="table table-light">
            <thead>
                <tr>
                    <th>Apellido</th>
                    <th>Salario</th>
                    <th>Departamento</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="empleado in empleados" :key="empleado">
                    <td>{{ empleado.apellido }}</td>
                    <td>{{ empleado.salario }}</td>
                    <td>{{ empleado.departamento }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
import ServiceEmpleado from "@/services/ServiceEmpleados";

const service = new ServiceEmpleado();

export default {
    name: "EmpleadosOficios",
    data() {
        return {
            empleados: [],
        };
    },
    methods: {
        getEmpleados() {
            service.getEmpleadosOficio(this.$route.params.oficio).then(result => {
                this.empleados = result;
            });
        },
    },
    mounted() {
        this.getEmpleados();
    },
    watch: {
        "$route.params.oficio"(nextVal, oldVal) {
            if (nextVal !== oldVal) {
                this.getEmpleados();
            }
        },
    },
};
</script>

<style scoped>
#div1 {
    margin: auto;
    margin-top: 2%;
    width: 80%;
    text-align: center;
}
h1 {
    color: white;
    background-color: black;
    padding: 2%;
    border-radius: 5px;
    width: 80%;
    margin: auto;
}
</style>
