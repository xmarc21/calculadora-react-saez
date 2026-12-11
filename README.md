# Calculadora React

Alumno: Marc Sáez Delgado

Calculadora hecha con React y Vite. Está dividida en tres componentes (Layout, Display y Boton) y funciona con `useState` y `eval`.

## Cómo arrancar el proyecto

```
npm install
npm run dev
```

Después abrir en el navegador la dirección que sale en la terminal (normalmente http://localhost:5173).

## Qué hace

- Escribir números y el punto.
- Operadores `+`, `-`, `X` (multiplicar) y `%` (dividir).
- `C` borra la pantalla y la operación anterior.
- `←` borra el último carácter.
- `=` calcula el resultado y deja arriba la operación que se ha hecho.
- Si la expresión no es válida (por ejemplo `5++` o `=` con la pantalla vacía) sale `Error`.

## Captura

![Calculadora funcionando](captura.png)
