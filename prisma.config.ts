import { defineConfig } from '@prisma/config';

export default defineConfig({
  // Prisma 7 requires the URL to be defined here for CLI commands like db push
  // It will read from the DATABASE_URL environment variable
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
