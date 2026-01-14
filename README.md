# 🛒 Mini Ecommerce -- Prueba Técnica

Este proyecto es una mini aplicación de ecommerce desarrollada como
prueba técnica. Incluye un frontend en **React** y un backend en
**Python (FastAPI)**.

------------------------------------------------------------------------

##  Tecnologías utilizadas

### Frontend

-   React
-   JavaScript
-   Fetch API
-   LocalStorage

### Backend

-   Python
-   FastAPI
-   Uvicorn

------------------------------------------------------------------------

##  Funcionalidades

### Productos

-   Listado de productos obtenido desde el backend
-   Visualización de nombre y precio

### Carrito de compras

-   Agregar productos al carrito
-   Aumentar cantidad de productos repetidos
-   Eliminar productos del carrito
-   Cálculo automático del total
-   Persistencia del carrito usando `localStorage`

### Backend

-   Endpoint para obtener productos
-   Endpoint para recibir y guardar el carrito (simulado)

------------------------------------------------------------------------

## 🗂 Estructura del proyecto

. ├── backend │ ├── main.py │ ├── requirements.txt │ └── venv │ ├──
frontend │ ├── src │ │ ├── App.jsx │ │ └── main.jsx │ ├── index.html │
└── package.json │ └── README.md

------------------------------------------------------------------------

## ⚙️ Instalación y ejecución

### Backend

``` bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

El backend se ejecuta en: http://127.0.0.1:8000

------------------------------------------------------------------------

###  Frontend

``` bash
cd frontend
npm install
npm run dev
```

El frontend se ejecuta en: http://localhost:5173

------------------------------------------------------------------------

## Endpoints disponibles

### Obtener productos

GET /products

### Guardar carrito

POST /cart

------------------------------------------------------------------------

##  Notas técnicas

-   El carrito se persiste en el navegador usando `localStorage`.
-   El backend simula el guardado del carrito.
-   En un entorno productivo, el backend podría conectarse a una base de
    datos como PostgreSQL, MySQL o MongoDB.

------------------------------------------------------------------------

## Autor

**Diego Villada**\
Ingeniería de Sistemas\
Prueba técnica -- React + Python
