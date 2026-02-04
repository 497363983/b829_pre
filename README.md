# Koch Snowflake React App

This project renders a **Koch snowflake** fractal using React, TypeScript and Vite. It also includes thorough unit & component tests powered by **Vitest** and **@testing-library/react**.

## Prerequisites

* **Node.js** `>=18` (tested on Node 20)
* **npm** `>=9`

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Vite will print the local URL, usually <http://localhost:5173>. The page reloads automatically when you edit source files.

---



## Running Tests

```bash
npm test
```

This executes **Vitest** in watchless CI-mode and should finish quickly.

---

## Using / Tuning the Fractal Component

`KochSnowflake` accepts an optional `order` prop that controls recursion depth (integer `>= 0`, default **5**):

```tsx
import KochSnowflake from "./KochSnowflake";

// Render a less detailed, order-3 snowflake
<KochSnowflake order={3} />
```

Higher orders show more detail but exponentially increase the number of vertices, so very high values may impact performance.

No additional user interaction (keyboard/mouse) is required to view the fractal.

---

## Useful npm Scripts

| Script          | Purpose                                   |
|-----------------|-------------------------------------------|
| `dev`           | Start Vite dev server with hot reload      |
| `build`         | Type-check & create production build       |
| `preview`       | Preview local production build             |
| `test`          | Run Vitest unit & component tests          |
| `lint`          | Run ESLint on the project                  |

