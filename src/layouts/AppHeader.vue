<script setup>
import { RouterLink } from 'vue-router'
// 1. IMPORTACIÓN CORREGIDA: Importamos la imagen usando el alias @/
import logoUrl from '@/assets/Logo1.png' 
</script>

<template>
    <header class="main-header">
        <div class="logo">
            <img :src="logoUrl" alt="Lubi Postres Logo" width="50" height="50">
            <span>Lubi Postres</span>
        </div>
        <nav>
            <RouterLink to="/">Inicio</RouterLink>
            <RouterLink to="/recetas">Recetas</RouterLink>
            <RouterLink to="/sobre-nosotros">Sobre Nosotros</RouterLink>
        </nav>
    </header>
</template>

<style scoped>
/* NOTA: Estos son estilos de estructura. Aplicaremos la paleta de colores después. */
.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    border-bottom: 1px solid #ccc;
}
.logo {
    display: flex;
    align-items: center;
}
.logo span {
    font-weight: bold;
    margin-left: 10px;
}
nav a {
    margin-left: 15px;
    text-decoration: none;
    color: #333; /* Color temporal para el texto del enlace */
}
</style>