# Encuesta de la clase

Aplicación React con Vite para la encuesta de Programación Interactiva.

## Cómo ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
npm run dev
```

Abre el navegador en `http://localhost:5173`.

## Estructura del proyecto

```
src/
├── data/
│   └── questions.js          # Las tres preguntas de la encuesta
├── components/
│   ├── Header.jsx            # Encabezado con el título de la app
│   ├── Footer.jsx            # Pie de página
│   ├── Panel.jsx             # Contenedor reutilizable con id, title y children
│   ├── RegisterForm.jsx      # Formulario de registro (nombre, correo, carrera)
│   ├── QuestionCard.jsx      # Tarjeta de pregunta con fieldset/legend
│   ├── ChoiceOption.jsx      # Opción de selección única (radio)
│   ├── TextAnswer.jsx        # Respuesta de texto libre (textarea)
│   └── AdminQuestionForm.jsx # Formulario para agregar preguntas
├── App.jsx                   # Composición de las tres pantallas
├── index.css                 # Estilos globales
└── main.jsx                  # Punto de entrada
```

## Declaración de uso de IA

Este proyecto fue desarrollado con asistencia de Antigravity (IA de Google DeepMind)
para generar la estructura de componentes siguiendo las especificaciones del laboratorio.
Todo el código fue revisado y validado por el estudiante.
