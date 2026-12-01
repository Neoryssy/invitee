// @ts-check

import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import { motionStudio } from "motion-studio"
import react from "@astrojs/react"

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [
      tailwindcss(),
      motionStudio({ serverUrl: "http://localhost:5200" }),
    ],
  },
  integrations: [react({ compiler: true })],
  scopedStyleStrategy: "class",
})
