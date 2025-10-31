import axios from "axios";
import Global from "@/Global";

export default class ServiceEmpleado {
    getEmpleadosOficio(oficio) {
        return new Promise(function (resolve) {
            let empleados = [];
            let request = "api/empleados/empleadosoficio/" + oficio;
            axios.get(Global.urlEmpleados + request).then(response => {
                empleados = response.data;
                resolve(empleados);
            });
        });
    }

    buscarEmpleado(id) {
        return new Promise(function (resolve) {
            let empleado = null;
            let request = "api/empleados/" + id;
            axios.get(Global.urlEmpleados + request).then(response => {
                empleado = response.data;
                resolve(empleado);
            });
        });
    }

    getEmpleados() {
        return new Promise(function (resolve) {
            let empleados = [];
            let request = "api/empleados";
            axios.get(Global.urlEmpleados + request).then(response => {
                empleados = response.data;
                resolve(empleados);
            });
        });
    }

    getOficios() {
        return new Promise(function (resolve) {
            let oficios = [];
            let request = "api/empleados/oficios";
            axios.get(Global.urlEmpleados + request).then(response => {
                oficios = response.data;
                resolve(oficios);
            });
        });
    }
}
