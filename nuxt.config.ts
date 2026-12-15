// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  // Evita que o build sobrescreva os arquivos do servidor de desenvolvimento.
  $production: {
    buildDir: '.cache/nuxt-build',
  },
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  runtimeConfig: {
    // Credenciais SMTP (privadas - apenas server-side)
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    smtpSecure: process.env.SMTP_SECURE,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
    smtpFrom: process.env.SMTP_FROM,
    contactEmail: process.env.CONTACT_EMAIL,
  },

  compatibilityDate: "2025-03-13",
})
