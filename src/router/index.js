// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import RecetasView from "../views/RecetasView.vue";
import RecetaDetalleView from "../views/RecetaDetalleView.vue"; 
import SobreNosotrosView from "../views/SobreNosotrosView.vue";

    const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: "/", name: "home", component: HomeView },

        // LISTA
        { path: "/recetas", name: "recetas", component: RecetasView },        ,

        // DETALLE (solo 1 receta)
        {
        path: "/recetas/:id",
        name: "receta-detalle",
        component:  RecetaDetalleView,
        props: true,
        },

        { path: "/sobre-nosotros", name: "sobre-nosotros", component: SobreNosotrosView },
    ],
    });

export default router;
