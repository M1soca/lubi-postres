<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import recetas from "@/components/data/recetas.json";

const route = useRoute();
const receta = computed(() => recetas.find(r => r.id === route.params.id));
</script>

<template>
    <section v-if="receta">
        <RouterLink to="/recetas">← Volver</RouterLink>

        <h1>{{ receta.titulo }}</h1>

        <p v-if="receta.meta">
        <strong>Porciones:</strong> {{ receta.meta.porciones }} |
        <strong>Tiempo:</strong> {{ receta.meta.tiempo }} |
        <strong>Dificultad:</strong> {{ receta.meta.dificultad }}
        </p>

        <h2>Ingredientes</h2>
        <div v-for="(grupo, idx) in receta.ingredientes" :key="idx">
        <h3>{{ grupo.titulo }}</h3>
        <ul>
            <li v-for="(it, i) in grupo.items" :key="i">{{ it }}</li>
        </ul>
        </div>

        <h2>Preparación</h2>
        <ol>
        <li v-for="(paso, i) in receta.preparacion" :key="i">{{ paso }}</li>
        </ol>

        <div v-if="receta.horneado">
        <h2>Horneado</h2>
        <p>
            <strong>Temperatura:</strong> {{ receta.horneado.temperatura }} |
            <strong>Tiempo:</strong> {{ receta.horneado.tiempo }}
        </p>
        <p v-if="receta.horneado.nota">{{ receta.horneado.nota }}</p>
        </div>

        <div v-if="receta.coccion">
        <h2>Cocción</h2>
        <p>
            <strong>Método:</strong> {{ receta.coccion.metodo }} |
            <strong>Temperatura:</strong> {{ receta.coccion.temperatura }} |
            <strong>Tiempo:</strong> {{ receta.coccion.tiempo }}
        </p>
        <p v-if="receta.coccion.nota">{{ receta.coccion.nota }}</p>
        </div>

        <div v-if="receta.reposo?.length">
        <h2>Reposo</h2>
        <ul>
            <li v-for="(r, i) in receta.reposo" :key="i">{{ r }}</li>
        </ul>
        </div>
    </section>

    <section v-else>
        <h1>Receta no encontrada</h1>
        <RouterLink to="/recetas">Volver a recetas</RouterLink>
    </section>
</template>
