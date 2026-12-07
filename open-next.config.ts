// Configuración de OpenNext para Cloudflare.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	// Todas las páginas se generan al compilar y no hay revalidación (ISR).
	// Sin esta caché, el Worker vuelve a renderizar cada página en cada visita y
	// supera el límite de CPU del plan gratuito (error 1102 / 500 intermitentes).
	// Con ella, sirve el HTML ya generado desde los archivos estáticos.
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
