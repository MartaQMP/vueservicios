<template>
    <div id="div1">
        <h1>Customers</h1>
        <hr />
        <label class="form-label">Introduce un ID:</label>
        <input v-model="id" style="text-align: center; width: 50%; margin: auto" type="text" class="form-control" />
        <br />
        <button @click="buscarCustomer()" style="width: 30%" class="btn btn-info">Buscar</button>
        <hr />
        <div v-if="customer">
            <table>
                <tr>
                    <th>ContactName:</th>
                    <td>{{ customer.ContactName }}</td>
                </tr>
                <tr>
                    <th>CompanyName:</th>
                    <td>{{ customer.CompanyName }}</td>
                </tr>
                <tr>
                    <th>ContactTitle:</th>
                    <td>{{ customer.ContactTitle }}</td>
                </tr>
                <tr>
                    <th>Address:</th>
                    <td>{{ customer.Address }}</td>
                </tr>
                <tr>
                    <th>City:</th>
                    <td>{{ customer.City }}</td>
                </tr>
                <tr>
                    <th>Address:</th>
                    <td>{{ customer.Country }}</td>
                </tr>
            </table>
        </div>
        <hr />
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Compañia</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="customer in customers" :key="customer">
                    <td>{{ customer.CustomerID }}</td>
                    <td>{{ customer.ContactName }}</td>
                    <td>{{ customer.CompanyName }}</td>
                </tr>
            </tbody>
        </table>
        
    </div>
</template>

<script>
import Global from "@/Global";
import axios from "axios";

export default {
    name: "CustomersComponent",
    data() {
        return {
            customers: [],
            id: "",
            customer: null,
        };
    },
    methods: {
        cargarCustomers() {
            let request = "customers";
            axios.get(Global.urlCustomers + request).then(response => {
                this.customers = response.data.value;
            });
        },
        buscarCustomer() {
            this.customers.forEach(customer => {
                if (customer.CustomerID.toUpperCase === this.id.toUpperCase) {
                    this.customer = customer;
                    
                }
            });
        },
    },
    mounted() {
        this.cargarCustomers();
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
table,
thead {
    border: 2px solid black;
    border-collapse: collapse;
    margin: auto;
    width: 80%;
}
tr {
    border: 1px solid grey;
}
</style>
