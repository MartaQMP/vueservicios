<template>
    <div id="div1">
        <h1>Coches</h1>
        <hr />
        <div v-for="coche in coches" :key="coche" id="div2">
            <h2>{{ coche.marca }} {{ coche.modelo }}</h2>
            <p>Conductor: {{ coche.conductor }}</p>
            <img :src="coche.imagen" />
        </div>
    </div>
</template>

<script>
import ServicesCoches from "@/services/ServicesCoches";

const service = new ServicesCoches();
//SI NCESITAMOS VARIABLES PARA TODO EL COMPONENT Y SUS METODOS
//SE DECLARA AQUI (mounted, methods, create)

export default {
    name: "CochesComponent",
    data() {
        return {
            coches: [],
        };
    },
    mounted() {
        service.getCoches().then(result => {
            this.coches = result;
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
img {
    width: 80%;
}
#div2 {
    background: linear-gradient(#bff02d, #5ef02d, #2df05e);
    border-radius: 5%;
    padding: 5%;
    width: 50%;
    margin: auto;
    margin-bottom: 2%;
    box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.2);
}
</style>
