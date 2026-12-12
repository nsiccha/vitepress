import { renderToString } from "vue/server-renderer";
import { createApp } from "./index.js";
// src/client/app/ssr.ts
async function render(path) {
	const { app, router } = await createApp();
	await router.go(path);
	const ctx = {
		content: "",
		vpIcons: /* @__PURE__ */ new Set()
	};
	ctx.content = await renderToString(app, ctx);
	return ctx;
}
export { render };
