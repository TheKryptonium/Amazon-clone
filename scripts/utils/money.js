export function formatCurrency(priceCents){
    return isNaN(priceCents)? formatCurrency(0):(Math.round(priceCents)/100).toFixed(2)
}

export default formatCurrency