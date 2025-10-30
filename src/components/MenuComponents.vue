<template>
    <div>
        <nav class="navbar navbar-expand-lg bg-dark navbar-dark">
            <div class="container-fluid">
                <a class="navbar-brand" href="#">Navbar</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav">
                        <li class="nav-item">
                            <router-view class="nav-link active" aria-current="page" to="/">Home</router-view>
                        </li>
                        <li class="nav-item">
                            <router-view class="nav-link" to="/customers">Customers</router-view>
                        </li>
                        <li class="nav-item">
                            <router-view class="nav-link" to="/empleados">Empleados</router-view>
                        </li>
                        <li class="nav-item">
                            <router-view class="nav-link" to="/coches">Coches</router-view>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </div>
</template>

<script>
export default {
    name:"MenuComponent"
};
</script>

<style scoped></style>
