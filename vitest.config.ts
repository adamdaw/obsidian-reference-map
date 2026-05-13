import { defineConfig } from 'vitest/config'
import { resolve } from 'path'

export default defineConfig({
	test: {
		environment: 'node',
		coverage: {
			provider: 'v8',
			include: ['src/apis/s2agAPI.ts', 'src/constants.ts'],
		},
	},
	resolve: {
		alias: {
			src: resolve(__dirname, 'src'),
		},
	},
})
