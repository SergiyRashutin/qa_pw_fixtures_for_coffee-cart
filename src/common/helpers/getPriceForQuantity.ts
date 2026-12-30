
export function unitPriceFormatStr(
  unitPrice: number,
  unitsNumber: number) {
  return priceFormatStr(unitPrice) + ' x ' + unitsNumber;
}

export function priceFormatStr(unitPrice: number) {
  return '$' + unitPrice.toFixed(2);
}

export function totalPriceFormatStr(totalPrice: number) {
  return 'Total: ' + priceFormatStr(totalPrice);
}