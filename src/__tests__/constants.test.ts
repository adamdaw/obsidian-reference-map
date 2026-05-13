import { describe, it, expect } from 'vitest'
import { DEFAULT_SETTINGS } from 'src/constants'

describe('DEFAULT_SETTINGS', () => {
	it('defaults semanticScholarApiKey to empty string', () => {
		expect(DEFAULT_SETTINGS.semanticScholarApiKey).toBe('')
	})
})
