import axios from "axios";
import Global from "@/Global";

export default class ServicesCohes {
    getCoches() {
        return new Promise(function (resolve) {
            let coches = [];
            let request = "webresources/coches";
            axios.get(Global.urlCoches + request).then(response => {
                coches = response.data;
                resolve(coches);
            });
        });
    }
}
