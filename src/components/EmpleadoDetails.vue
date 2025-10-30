<template>
    <div id="div1">
        <h1>Empleados</h1>
        <hr />
        <form v-on:submit.prevent="buscarEmpleado()">
            <label class="form-label">Seleccione el empleado</label>
            <select class="form-select" v-model="id">
                <option v-for="empleado in empleados" :value="empleado.idEmpleado" :key="empleado">{{ empleado.apellido }}</option>
            </select>
            <button class="btn btn-primary">Detalles</button>
        </form>
        <hr />
        <table class="table" v-if="empleado">
            <tr>
                <th>Apellido</th>
                <td>{{ empleado.apellido }}</td>
            </tr>
            <tr>
                <th>Oficio</th>
                <td>{{ empleado.oficio }}</td>
            </tr>
            <tr>
                <th>Salario</th>
                <td>{{ empleado.salario }}</td>
            </tr>
            <tr>
                <th>Departamento</th>
                <td>{{ empleado.departamento }}</td>
            </tr>
        </table>
    </div>
</template>

<script>
import Global from "@/Global";
import axios from "axios";

export default {
    name: "EmpleadosDetails",
    data() {
        return {
            empleados: [],
            id: 0,
            empleado: null,
        };
    },
    methods: {
        buscarEmpleado() {
            let request = "api/empleados/" + this.id;
            axios.get(Global.urlEmpleados + request).then(response => {
                this.empleado = response.data;
            });
        },
    },
    mounted() {
        let request = "api/empleados";
        axios.get(Global.urlEmpleados + request).then(response => {
            this.empleados = response.data;
        });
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
table {
    border: 2px solid black;
    border-collapse: collapse;
}

</style>
