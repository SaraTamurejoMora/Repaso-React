# 🧠 Repaso React

## ⚙️ Comprobar instalación de Node
```bash
node -v
```

---

## 🚀 Crear un nuevo proyecto con Vite
```bash
npm create vite@latest
```

1. Introduce el nombre del proyecto.  
2. Selecciona el **framework**: `React`.  
3. Selecciona el **lenguaje**: `JavaScript`.

Luego:
```bash
cd nombreDelProyecto
npm install
npm run dev
```

---

## 🎨 Instalar Tailwind CSS (opcional)
Guía oficial: [Tailwind + Vite](https://v3.tailwindcss.com/docs/guides/vite)

---

## 📦 Trabajar con JSON en React

### ✅ Caso 1: JSON simple en archivo separado
**data.json**
```json
[
  { "id": 1, "nombre": "Manzana", "precio": 1.2 },
  { "id": 2, "nombre": "Pera", "precio": 1.5 }
]
```

**ListaFrutas.jsx**
```jsx
import React from "react";
import data from "../data/data.json";

function ListaFrutas() {
  return (
    <ul>
      {data.map((fruta) => (
        <li key={fruta.id}>
          {fruta.nombre} - {fruta.precio} €
        </li>
      ))}
    </ul>
  );
}

export default ListaFrutas;
```

---

### 🧩 Caso 2: Objeto con varios arrays dentro
**data.json**
```json
{
  "frutas": [
    { "id": 1, "nombre": "Manzana" },
    { "id": 2, "nombre": "Pera" }
  ],
  "verduras": [
    { "id": 1, "nombre": "Zanahoria" },
    { "id": 2, "nombre": "Lechuga" }
  ]
}
```

**ListaProductos.jsx**
```jsx
import React from "react";
import data from "../data/data.json";

function ListaProductos() {
  return (
    <div>
      <h2>Frutas</h2>
      <ul>
        {data.frutas.map((item) => (
          <li key={`fruta-${item.id}`}>{item.nombre}</li>
        ))}
      </ul>

      <h2>Verduras</h2>
      <ul>
        {data.verduras.map((item) => (
          <li key={`verdura-${item.id}`}>{item.nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaProductos;
```

👉 Aquí estás haciendo un `.map()` por cada array dentro del JSON.

---

### 🧩 Caso 3: Array con objetos que contienen arrays internos
**data.json**
```json
[
  {
    "categoria": "Frutas",
    "items": [
      { "id": 1, "nombre": "Manzana" },
      { "id": 2, "nombre": "Pera" }
    ]
  },
  {
    "categoria": "Verduras",
    "items": [
      { "id": 3, "nombre": "Zanahoria" },
      { "id": 4, "nombre": "Lechuga" }
    ]
  }
]
```

**ListaCategorias.jsx**
```jsx
import React from "react";
import data from "../data/data.json";

function ListaCategorias() {
  return (
    <div>
      {data.map((categoria) => (
        <div key={categoria.categoria}>
          <h2>{categoria.categoria}</h2>
          <ul>
            {categoria.items.map((item) => (
              <li key={item.id}>{item.nombre}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ListaCategorias;
```

👉 Aquí estás haciendo un `.map()` **anidado** (uno para las categorías y otro para sus elementos).

---

### 🧩 Caso 4: JSON complejo
**data.json**
```json
{
  "tienda": "Supermercado Pepe",
  "direccion": "Calle Mayor 123",
  "categorias": [
    {
      "nombre": "Frutas",
      "productos": [
        { "id": 1, "nombre": "Manzana", "precio": 1.2 },
        { "id": 2, "nombre": "Pera", "precio": 1.5 }
      ]
    },
    {
      "nombre": "Verduras",
      "productos": [
        { "id": 3, "nombre": "Lechuga", "precio": 0.8 }
      ]
    }
  ]
}
```

**Tienda.jsx**
```jsx
import React from "react";
import data from "../data/data.json";

function Tienda() {
  return (
    <div>
      <h1>{data.tienda}</h1>
      <p>{data.direccion}</p>

      {data.categorias.map((cat) => (
        <div key={cat.nombre}>
          <h2>{cat.nombre}</h2>
          <ul>
            {cat.productos.map((prod) => (
              <li key={prod.id}>
                {prod.nombre} - {prod.precio} €
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default Tienda;
```

---

### 🧩 Caso 5: Ejemplo complejo de temas en React
**temasReact.json**
```json
{
  "temas": [
    {
      "categoria": "Hooks",
      "descripcion": "Conceptos y hooks más usados en React.",
      "items": [
        { "id": 1, "titulo": "useState", "detalle": "Gestiona el estado local de un componente funcional." },
        { "id": 2, "titulo": "useEffect", "detalle": "Permite ejecutar efectos secundarios como llamadas a APIs o suscripciones." },
        { "id": 3, "titulo": "useContext", "detalle": "Accede a valores globales sin necesidad de pasar props manualmente." },
        { "id": 4, "titulo": "useRef", "detalle": "Crea una referencia mutable que persiste entre renders." },
        { "id": 5, "titulo": "useMemo", "detalle": "Memoriza valores costosos de calcular para optimizar el rendimiento." },
        { "id": 6, "titulo": "useCallback", "detalle": "Memoriza funciones para evitar renders innecesarios en componentes hijos." },
        { "id": 7, "titulo": "useReducer", "detalle": "Alternativa avanzada a useState para manejar lógica de estado compleja." },
        { "id": 8, "titulo": "Custom Hooks", "detalle": "Permiten extraer lógica reutilizable en funciones personalizadas." }
      ]
    },
    {
      "categoria": "Formularios",
      "descripcion": "Creación y manejo de formularios en React.",
      "items": [
        { "id": 1, "titulo": "Formulario controlado", "detalle": "Cada input está vinculado al estado mediante useState." },
        { "id": 2, "titulo": "Formulario no controlado", "detalle": "Los valores se acceden mediante referencias (useRef) en lugar de estado." },
        { "id": 3, "titulo": "Manejo de eventos", "detalle": "Uso de onChange, onSubmit, preventDefault y gestión del estado de los inputs." },
        { "id": 4, "titulo": "FormData API", "detalle": "Alternativa para obtener los datos de un formulario sin usar estado." }
      ]
    },
    {
      "categoria": "Validación de formularios",
      "descripcion": "Formas de validar campos en formularios React.",
      "items": [
        { "id": 1, "titulo": "Validación manual", "detalle": "Comprobaciones dentro del handleSubmit o en cada cambio de input." },
        { "id": 2, "titulo": "Validación con expresiones regulares", "detalle": "Uso de regex para validar emails, contraseñas o formatos personalizados." },
        { "id": 3, "titulo": "Validación con librerías", "detalle": "Uso de herramientas como Formik o React Hook Form para simplificar la validación." },
        { "id": 4, "titulo": "Mensajes de error y feedback visual", "detalle": "Mostrar mensajes de error o destacar inputs inválidos dinámicamente." }
      ]
    },
    {
      "categoria": "Componentes",
      "descripcion": "Tipos y buenas prácticas al trabajar con componentes.",
      "items": [
        { "id": 1, "titulo": "Componentes funcionales", "detalle": "Basados en funciones, con soporte para hooks y renderización declarativa." },
        { "id": 2, "titulo": "Props", "detalle": "Mecanismo para pasar datos entre componentes padre e hijo." },
        { "id": 3, "titulo": "PropTypes y TypeScript", "detalle": "Definición de tipos y validación de props." },
        { "id": 4, "titulo": "Componentes controlados", "detalle": "El estado lo gestiona el componente padre mediante props." },
        { "id": 5, "titulo": "Componentes no controlados", "detalle": "El componente gestiona su propio estado interno." },
        { "id": 6, "titulo": "Renderizado condicional", "detalle": "Mostrar u ocultar contenido según el estado o props." },
        { "id": 7, "titulo": "Listas y keys", "detalle": "Uso de .map() y claves únicas para renderizar listas de elementos." },
        { "id": 8, "titulo": "Composición vs herencia", "detalle": "Reutilización de componentes mediante props.children y composición." }
      ]
    }
  ]
}
```

**ListaTemas.jsx**
```jsx
import React from "react";
import temas from "../data/temasReact.json";

function ListaTemas() {
  return (
    <div>
      {temas.temas.map((categoria) => (
        <div key={categoria.categoria}>
          <h2>{categoria.categoria}</h2>
          <p>{categoria.descripcion}</p>
          <ul>
            {categoria.items.map((item) => (
              <li key={item.id}>
                <strong>{item.titulo}:</strong> {item.detalle}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ListaTemas;
```

---

💡 **Consejo:** Cuanto más estructurado esté tu JSON, más fácil será recorrerlo en React con `.map()` anidados.
