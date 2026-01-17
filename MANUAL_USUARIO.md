
# 📘 Manual de Usuario - Sistema de Gestión de Citas Académicas

Este sistema permite al Dr. Daniel Malacara Doblado y su equipo gestionar, normalizar y reportar citas académicas de manera eficiente, utilizando tecnologías modernas de alineación de datos e Inteligencia Artificial.

---

## 1. Acceso al Sistema

El sistema es una aplicación web. Una vez desplegada, puede acceder a través de la URL proporcionada (ej. `https://control-de-menciones.vercel.app`).
*Para uso local, la dirección es `http://localhost:3000`.*

---

## 2. Visión General de la Interfaz

La aplicación se divide en tres pestañas principales de navegación:

1.  **📂 Carga / Sincronización**: Para importar datos nuevos desde archivos o texto.
2.  **📝 Gestión BD**: Para ver, editar y eliminar registros almacenados en la base de datos.
3.  **📄 Reporte PDF**: Para previsualizar y descargar el informe oficial.

---

## 3. Guía Paso a Paso

### A. Carga de Datos (Pestaña "Carga")

Tiene dos formas de ingresar información al sistema:

#### **Método 1: Archivos CSV (Masivo)**
Si tiene sus datos en Excel, guárdelos como `.csv` (Valores separados por comas) y súbalos aquí.
*   **Artículos (Papers)**: Arrastre el archivo `papers.csv`.
*   **Citas (Citations)**: Arrastre el archivo `citations.csv`.

> **Nota**: El sistema validará automáticamente que los archivos tengan el formato correcto. Si hay errores, le avisará.

#### **Método 2: ✨ Importación Mágica con IA (Recomendado)**
¿Encontró una lista de referencias en un PDF, página web o documento de Word?
1.  Copie el texto completo de la bibliografía (incluso si está "sucio" o con formato extraño).
2.  Péguelo en el cuadro de texto **"Importación Mágica con IA"**.
3.  Haga clic en **"PROCESAR CON GEMINI"**.
4.  El sistema utilizará Inteligencia Artificial para leer, extraer y estructurar cada cita automáticamente y guardarla en la base de datos.

### B. Gestión y Edición (Pestaña "Gestión BD")

Aquí visualiza su base de datos completa (con persistencia en la Nube).

*   **Editar**: Modifique directamente los campos de texto (Autores, Año, Título) en la tarjeta correspondiente. Los cambios se guardan automáticamente.
*   **Agregar Manualmente**: Use el botón **"Nuevo Artículo"** para crear un registro en blanco.
*   **Agregar Cita**: En cada artículo, use el botón **"AGREGAR CITA MANUAL"** para insertar una referencia específica.
*   **Eliminar**: Use el icono de 🗑️ (papelera) para borrar artículos o citas individuales.

> **Seguridad**: Los cambios que haga aquí se reflejan instantáneamente en la base de datos en la nube (Firestore).

### C. Generación de Reporte (Pestaña "Reporte PDF")

1.  Ingrese el **"Año del Reporte"** en la barra superior (ej. 2025).
2.  Revise la vista previa del documento. La numeración es automática e inteligente.
3.  Haga clic en el botón azul **"DESCARGAR PDF"**.
4.  Se generará un archivo `Daniel_Malacara_Doblado_CITAS_[Año].pdf` listo para imprimir o enviar.

---

## 4. Solución de Problemas Frecuentes

*   **"No veo mis datos"**: Asegúrese de tener conexión a internet. El sistema necesita red para conectarse a la nube de Invernube/Firebase.
*   **"Error al procesar con IA"**: Verifique que la API Key esté configurada correctamente o intente con un bloque de texto más pequeño.
*   **Modo Oscuro**: Puede alternar entre tema claro y oscuro usando el icono de ☀️/🌙 en la esquina superior derecha.

---
**Soporte Técnico**: Desarrollado por el equipo de Ingeniería de Contexto.
