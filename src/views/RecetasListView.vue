<script setup>
import { RouterLink } from 'vue-router'
import recetas from "@/components/data/recetas.json";
</script>

<template>
    <section>
        <h1>Recetas</h1>

        <article v-for="r in recetas" :key="r.id" style="margin-bottom:16px;">
        <h2>{{ r.titulo }}</h2>
        <p>
            <strong>Porciones:</strong> {{ r.meta?.porciones }} |
            <strong>Tiempo:</strong> {{ r.meta?.tiempo }} |
            <strong>Dificultad:</strong> {{ r.meta?.dificultad }}
        </p>

        <RouterLink :to="`/recetas/${r.id}`">Ver receta</RouterLink>
        </article>
    </section>
</template>
