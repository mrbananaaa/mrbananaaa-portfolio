vim.lsp.config("tailwindcss", {
	settings = {
		tailwindCSS = {
			experimental = {
				configFile = {
					["apps/web/src/styles.css"] = "apps/web/src/**",
					["apps/cms/src/app/(frontend)/styles.css"] = "apps/cms/src/**",
					["packages/ui/src/styles/globals.css"] = "packages/ui/src/**",
				},
			},
		},
	},
})
