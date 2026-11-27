import adapter from "@sveltejs/adapter-auto";
import adapterStatic from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";
import process from "node:process";

const githubPages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: githubPages
        ? adapterStatic({ fallback: "404.html", strict: false })
        : adapter(),
      paths: { base: githubPages ? "/alibayatmokhtari" : "" },
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },

      // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
      // If your environment is not supported, or you settled on a specific environment, switch out the adapter.
      // See https://svelte.dev/docs/kit/adapters for more information about adapters.
    }),
  ],
});
