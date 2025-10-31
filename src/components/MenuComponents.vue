<template>
    <div>
        <nav class="navbar navbar-expand-lg bg-dark navbar-dark">
            <div class="container-fluid">
                <p class="navbar-brand">Menu</p>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav">
                        <li class="nav-item">
                            <router-link class="nav-link active" aria-current="page" to="/">Home</router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" to="/customers">Customers</router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" to="/empleados">Empleados</router-link>
                        </li>
                        <li class="nav-item">
                            <router-link class="nav-link" to="/coches">Coches</router-link>
                        </li>
                        <li class="nav-item dropdown">
                            <p class="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">Oficios</p>
                            <ul class="dropdown-menu">
                                <li v-for="oficio in oficios" :key="oficio">
                                    <router-link class="dropdown-item" :to="'/empleadosoficios/' + oficio">{{ oficio }}</router-link>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </div>
</template>

<script>
import ServiceEmpleado from "@/services/ServiceEmpleados";

const service = new ServiceEmpleado();

export default {
    name: "MenuComponent",
    data() {
        return {
            oficios: [],
        };
    },
    mounted() {
        service.getOficios().then(result => {
            this.oficios = result;
        });
    },
};
</script>

<style scoped></style>
