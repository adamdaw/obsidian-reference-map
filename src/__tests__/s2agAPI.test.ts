import { describe, it, expect, vi, beforeEach } from 'vitest'

// vi.mock is hoisted — use vi.hoisted() so the variable is available at hoist time
const mockRequestUrl = vi.hoisted(() => vi.fn())
vi.mock('obsidian', () => ({ requestUrl: mockRequestUrl }))

import {
	apiKeyHeaders,
	getBatchItems,
	getIndexItem,
	getReferenceItems,
	getCitationItems,
	getSearchItems,
} from 'src/apis/s2agAPI'

const OK_RESPONSE = { status: 200, json: { data: [] } }
const ERROR_RESPONSE = { status: 429, json: {} }

beforeEach(() => {
	mockRequestUrl.mockReset()
	mockRequestUrl.mockResolvedValue(OK_RESPONSE)
})

describe('apiKeyHeaders', () => {
	it('returns empty object when key is empty string', () => {
		expect(apiKeyHeaders('')).toEqual({})
	})

	it('returns x-api-key header when key is provided', () => {
		expect(apiKeyHeaders('my-test-key')).toEqual({ 'x-api-key': 'my-test-key' })
	})
})

describe('getBatchItems', () => {
	it('sends x-api-key header when api key is provided', async () => {
		await getBatchItems(['paper1'], false, 'secret-key')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers['x-api-key']).toBe('secret-key')
	})

	it('omits x-api-key header when api key is empty', async () => {
		await getBatchItems(['paper1'], false, '')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers).not.toHaveProperty('x-api-key')
	})

	it('returns empty array on non-200 response', async () => {
		mockRequestUrl.mockResolvedValue(ERROR_RESPONSE)
		const result = await getBatchItems(['paper1'])
		expect(result).toEqual([])
	})

	it('propagates requestUrl errors to the caller', async () => {
		mockRequestUrl.mockRejectedValue(new Error('network error'))
		await expect(getBatchItems(['paper1'])).rejects.toThrow('network error')
	})
})

describe('getIndexItem', () => {
	it('sends x-api-key header when api key is provided', async () => {
		mockRequestUrl.mockResolvedValue({ status: 200, json: { paperId: 'abc' } })
		await getIndexItem('abc', false, 'secret-key')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers['x-api-key']).toBe('secret-key')
	})

	it('omits x-api-key header when api key is empty', async () => {
		mockRequestUrl.mockResolvedValue({ status: 200, json: { paperId: 'abc' } })
		await getIndexItem('abc', false, '')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers).not.toHaveProperty('x-api-key')
	})

	it('returns null on non-200 response', async () => {
		mockRequestUrl.mockResolvedValue(ERROR_RESPONSE)
		const result = await getIndexItem('abc')
		expect(result).toBeNull()
	})
})

describe('getReferenceItems', () => {
	it('sends x-api-key header when api key is provided', async () => {
		await getReferenceItems('abc', 100, false, 'secret-key')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers['x-api-key']).toBe('secret-key')
	})

	it('omits x-api-key header when api key is empty', async () => {
		await getReferenceItems('abc', 100, false, '')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers).not.toHaveProperty('x-api-key')
	})

	it('returns empty array on non-200 response', async () => {
		mockRequestUrl.mockResolvedValue(ERROR_RESPONSE)
		const result = await getReferenceItems('abc')
		expect(result).toEqual([])
	})
})

describe('getCitationItems', () => {
	it('sends x-api-key header when api key is provided', async () => {
		await getCitationItems('abc', 100, false, 'secret-key')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers['x-api-key']).toBe('secret-key')
	})

	it('omits x-api-key header when api key is empty', async () => {
		await getCitationItems('abc', 100, false, '')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers).not.toHaveProperty('x-api-key')
	})

	it('returns empty array on non-200 response', async () => {
		mockRequestUrl.mockResolvedValue(ERROR_RESPONSE)
		const result = await getCitationItems('abc')
		expect(result).toEqual([])
	})
})

describe('getSearchItems', () => {
	it('sends x-api-key header when api key is provided', async () => {
		await getSearchItems('neural networks', 10, false, 'secret-key')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers['x-api-key']).toBe('secret-key')
	})

	it('omits x-api-key header when api key is empty', async () => {
		await getSearchItems('neural networks', 10, false, '')
		const call = mockRequestUrl.mock.calls[0][0]
		expect(call.headers).not.toHaveProperty('x-api-key')
	})

	it('returns empty array on non-200 response', async () => {
		mockRequestUrl.mockResolvedValue(ERROR_RESPONSE)
		const result = await getSearchItems('neural networks', 10)
		expect(result).toEqual([])
	})
})
