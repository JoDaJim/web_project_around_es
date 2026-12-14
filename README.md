# TripleTen web_project_around_es — Alrededor de los EE.UU.

**Alrededor de los EE.UU.** comenzó como una página construida con HTML y CSS, cuya estructura inicial fue proporcionada por TripleTen.

A lo largo de su desarrollo, incorporé interactividad mediante JavaScript, permitiendo editar perfiles, agregar y eliminar tarjetas e interactuar con las imágenes.

Además, apliqué **TypeScript y programación orientada a objetos (POO)** para organizar la lógica en clases reutilizables, mejorar la separación de responsabilidades y fortalecer la seguridad del código mediante el tipado estático.

## ¿Qué encontrarás aquí?

Una página donde puedes personalizar tu perfil y compartir imágenes mediante tarjetas con títulos y enlaces.

Cada tarjeta permite dar o quitar «Me gusta», eliminarla y abrir su imagen en una vista ampliada.

## ¿Cómo fue construido?

Organicé la lógica del proyecto en clases TypeScript con responsabilidades específicas: `Card` y `Section` gestionan las tarjetas, `UserInfo` administra el perfil y `FormValidator` valida los formularios.

Para las ventanas emergentes, utilicé herencia mediante `Popup`, `PopupWithForm` y `PopupWithImage`.

Conecté las clases utilizando módulos y callbacks, realizando pruebas para comprobar su funcionamiento.

## Tecnologías y técnicas utilizadas

- **HTML5:** estructura semántica, formularios y plantillas `<template>`.
- **CSS3:** metodología BEM, diseño responsive y estilos interactivos.
- **TypeScript:** tipado estático, interfaces, genéricos y compilación a JavaScript.
- **Programación orientada a objetos:** clases, encapsulación, herencia y reutilización de código.
- **JavaScript ES6+:** módulos, callbacks, funciones flecha y métodos como `forEach()`, `some()` y `trim()`.
- **DOM y eventos:** manipulación de elementos, gestión de eventos y validación de formularios.
- **Herramientas:** npm, compilador TypeScript, Git, GitHub y DevTools.

## Retos durante el desarrollo

Uno de mis mayores desafíos fue comprender cómo organizar la lógica del proyecto y distribuir las responsabilidades entre diferentes clases.

La transición de JavaScript a TypeScript también representó un reto, especialmente al trabajar con tipos, elementos del DOM y posibles valores `null`.

Aprendí a resolver estos problemas progresivamente, reutilizando código, realizando pruebas y procurando mantener las funcionalidades originales.

## Aprendizajes

Este proyecto me permitió comprender mejor cómo estructurar una aplicación, pasando de funciones independientes a una arquitectura basada en clases.

Aprendí la importancia del tipado, la encapsulación y la separación de responsabilidades para desarrollar código más organizado, reutilizable y fácil de mantener.

Cada desafío reforzó mis conocimientos y me ayudó a ganar confianza para afrontar proyectos de mayor complejidad.

## GitHub Pages:

Puedes visitar este proyecto desde el siguiente enlace:

[Ver el proyecto en GitHub Pages](https://jodajim.github.io/web_project_around_es/)

Desde mi perfil de GitHub también podrás encontrar este proyecto, mis trabajos actuales y los próximos proyectos que iré desarrollando.
