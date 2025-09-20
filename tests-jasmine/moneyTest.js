import {formatCurrency} from '../scripts/utils/money.js'

describe('test suite: format currency', ()=>{
    it('Converts cents to dollar', ()=>{
        expect(formatCurrency(123456)).toBe('1234.56')
        expect(formatCurrency(1000)).toBe('10.00')})
    it('Handles edge cases', ()=>{
        expect(formatCurrency(-100)).toBe('-1.00')
        expect(formatCurrency(99999999999)).toBe('999999999.99')
    })
    it('Handles invalid inputs gracefully', ()=>{
        expect(formatCurrency('abc')).toBe('0.00')
        expect(formatCurrency(null)).toBe('0.00')
        expect(formatCurrency(undefined)).toBe('0.00')
        expect(formatCurrency(NaN)).toBe('0.00')
    })
    it('Handles very large numbers', ()=>{
        expect(formatCurrency(123456789012345)).toBe('1234567890123.45')
    })
    it('Handles small numbers correctly', ()=>{
        expect(formatCurrency(1)).toBe('0.01')
        expect(formatCurrency(9)).toBe('0.09')
    })
    it('Handles zero correctly', ()=>{
        expect(formatCurrency(0)).toBe('0.00')
    })
})