# Guía de Instalación para Visual Studio Code

## Pasos para copiar el proyecto a Visual Studio Code:

### 1. Crear carpeta del proyecto
```bash
mkdir talkbridge-app
cd talkbridge-app
```

### 2. Inicializar proyecto Node.js
```bash
npm init -y
```

### 3. Instalar dependencias
```bash
npm install react@^18.3.1 react-dom@^18.3.1 lucide-react@^0.344.0
npm install -D @types/react@^18.3.5 @types/react-dom@^18.3.0 @vitejs/plugin-react@^4.3.1 vite@^5.4.2 typescript@^5.5.3 tailwindcss@^3.4.1 autoprefixer@^10.4.18 postcss@^8.4.35
```

### 4. Configurar Tailwind CSS
```bash
npx tailwindcss init -p
```

### 5. Copiar archivos
Copia todos los archivos de este proyecto a tu carpeta:
- `src/` (toda la carpeta con todos los componentes)
- `index.html`
- `package.json`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `vite.config.ts`
- `tailwind.config.js`
- `postcss.config.js`

### 6. Ejecutar el proyecto
```bash
npm run dev
```

## Estructura de archivos que debes copiar:

```
tu-proyecto/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    └── components/
        ├── LanguageSelector.tsx
        ├── Dashboard.tsx
        ├── PronunciationPractice.tsx
        ├── WritingPractice.tsx
        ├── ReadingComprehension.tsx
        ├── ConversationPractice.tsx
        ├── ListeningPractice.tsx
        ├── GrammarExercises.tsx
        ├── VocabularyBuilder.tsx
        └── InteractiveGames.tsx
```

¡Listo! Tu aplicación estará funcionando en http://localhost:5173