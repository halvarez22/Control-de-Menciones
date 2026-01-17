
# 📚 Gestión de Citas Académicas - Enterprise Grade

![Status](https://img.shields.io/badge/Status-Production-green)
![Security](https://img.shields.io/badge/Security-ISO%2FIEC_27034-blue)
![Quality](https://img.shields.io/badge/SQA-High-purple)
![AI](https://img.shields.io/badge/AI-Gemini_1.5-orange)

Aplicación moderna para la gestión, normalización y reporte de citas académicas, diseñada para el Dr. Daniel Malacara Doblado (CIO). Desarrollada con estándares de ingeniería de software robustos.

## 🚀 Características Principales

### 💎 Experiencia de Usuario (UX)
- **Interfaz Reactiva**: Construida con React 18, TailwindCSS y Lucide Icons.
- **Dark Mode**: Soporte nativo y persistente para modo oscuro.
- **Feedback Inmediato**: Sistema de notificaciones Toast y estados de carga.

### ☁️ Cloud & Persistencia (Firebase)
- **Base de Datos NoSQL**: Firestore Database para almacenamiento en tiempo real.
- **Sincronización Bidireccional**: Los cambios se guardan instantáneamente en la nube.
- **Operaciones por Lotes**: Importación masiva de CSV optimizada para minimizar lecturas/escrituras.

### 🧠 Inteligencia Artificial (Gemini Powered)
- **Magic Import**: Pega bibliografía sin formato (PDF, Word, Web) y la IA extraerá, limpiará y estructurará los datos automáticamente.
- **Normalización**: (Próximamente) Detección de duplicados y corrección de nombres de autores.

### 🔌 Model Context Protocol (MCP)
- **Servidor MCP Incluido**: Expone los datos de la aplicación a agentes de IA (Claude, ChatGPT) para consultas directas sobre la base de conocimiento bibliográfico.

### 🛡️ Calidad y Seguridad (SQA)
- **Validación Estricta**: Esquemas **Zod** para asegurar la integridad de datos de entrada.
- **Arquitectura SOLID**: Separación de responsabilidades (Services, Hooks, Components).
- **Tipado Estático**: TypeScript estricto en todo el proyecto.

## 🛠️ Stack Tecnológico

- **Frontend**: React, Vites, TypeScript.
- **Estilos**: Tailwind CSS, PostCSS.
- **Backend/DB**: Firebase Firestore.
- **AI**: Google Generative AI SDK (Gemini).
- **Protocolos**: Model Context Protocol SDK.
- **PDF Engine**: jsPDF.
- **QA**: Vitest, Zod.

## 📦 Instalación y Despliegue

### Requisitos Previos
- Node.js 18+
- Cuenta de Firebase
- Google AI Studio API Key

### Scripts
```bash
# Desarrollo
npm run dev

# Construcción para Producción
npm run build

# Tests
npm run test

# Iniciar Servidor MCP
npm run mcp
```

## 🔐 Variables de Entorno (.env.local)

```env
VITE_GEMINI_API_KEY=tu_api_key_aqui
```
*Nota: La configuración de Firebase está hardcodeada en `src/lib/firebase.ts` por conveniencia del MVP, pero debería migrarse a env vars en un entorno CI/CD estricto.*

---
Desarrollado con ❤️ y 🤖 para la Ciencia.
