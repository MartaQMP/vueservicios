<template>
    <div id="div1">
        <h1>Home</h1>
        <hr />
        <h2>{{ mensaje }}</h2>
    </div>
</template>

<script>
import ServiceEjemplo from "@/services/ServicesEjemplo";

//PARA PODER UTILIZAR EL SERVICIO NECESITAMOS UNAS INSTANCIA (VARIABLE/OBJETO)
//DE LA CLASE SERVICIO
const service = new ServiceEjemplo();
export default {
    name: "HomeComponent",
    data() {
        return {
            mensaje: "",
        };
    },
    mounted() {
        this.mensaje = service.getSaludo("Marta");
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
