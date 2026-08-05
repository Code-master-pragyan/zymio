/**
 * Normalizes common unit names to standard internal units.
 */
const normalizeUnitName = (unit) => {
  if (!unit) return '';
  const u = unit.toLowerCase().trim().replace(/\s+/g, '');
  
  if (['g', 'gm', 'gms', 'gram', 'grams'].includes(u)) return 'g';
  if (['kg', 'kgs', 'kilogram', 'kilograms'].includes(u)) return 'kg';
  if (['ml', 'milliliter', 'milliliters', 'millilitre'].includes(u)) return 'ml';
  if (['l', 'liter', 'liters', 'litre', 'litres'].includes(u)) return 'L';
  if (['tsp', 'tsps', 'teaspoon', 'teaspoons'].includes(u)) return 'tsp';
  if (['tbsp', 'tbsps', 'tablespoon', 'tablespoons'].includes(u)) return 'tbsp';
  if (['cup', 'cups'].includes(u)) return 'cup';
  if (['piece', 'pieces', 'pc', 'pcs', 'count'].includes(u)) return 'piece';
  
  return unit.toLowerCase().trim();
};

/**
 * Checks if two normalized units are in the same compatible group for aggregation.
 */
const areUnitsCompatible = (unit1, unit2) => {
  const groupMass = ['g', 'kg'];
  const groupVolume = ['ml', 'L'];
  const groupSpoons = ['tsp', 'tbsp'];

  if (unit1 === unit2) return true;
  if (groupMass.includes(unit1) && groupMass.includes(unit2)) return true;
  if (groupVolume.includes(unit1) && groupVolume.includes(unit2)) return true;
  if (groupSpoons.includes(unit1) && groupSpoons.includes(unit2)) return true;
  
  return false;
};

/**
 * Converts a quantity and unit into a base unit representation.
 * @returns { quantity: Number, unit: String }
 */
const toBaseUnit = (quantity, unit) => {
  if (unit === 'kg') return { quantity: quantity * 1000, unit: 'g' };
  if (unit === 'L') return { quantity: quantity * 1000, unit: 'ml' };
  if (unit === 'tbsp') return { quantity: quantity * 3, unit: 'tsp' }; // 1 tbsp = 3 tsp
  
  return { quantity, unit };
};

/**
 * Converts a base quantity and unit into the best formatted representation.
 * e.g., 1500 g -> 1.5 kg
 * @returns { quantity: Number, unit: String }
 */
const fromBaseUnit = (quantity, baseUnit) => {
  if (baseUnit === 'g' && quantity >= 1000) {
    return { quantity: +(quantity / 1000).toFixed(2), unit: 'kg' };
  }
  if (baseUnit === 'ml' && quantity >= 1000) {
    return { quantity: +(quantity / 1000).toFixed(2), unit: 'L' };
  }
  if (baseUnit === 'tsp' && quantity >= 3 && quantity % 3 === 0) {
    return { quantity: quantity / 3, unit: 'tbsp' };
  }
  
  // Format long decimals
  return { quantity: +(quantity.toFixed(2)), unit: baseUnit };
};

/**
 * Sums two quantities by converting them to a compatible base unit.
 * Throws if units are incompatible.
 * @returns { quantity: Number, unit: String }
 */
const addQuantities = (qty1, unit1, qty2, unit2) => {
  const norm1 = normalizeUnitName(unit1);
  const norm2 = normalizeUnitName(unit2);

  if (!areUnitsCompatible(norm1, norm2)) {
    throw new Error('Incompatible units');
  }

  const base1 = toBaseUnit(qty1, norm1);
  const base2 = toBaseUnit(qty2, norm2);

  const totalBaseQty = base1.quantity + base2.quantity;
  return fromBaseUnit(totalBaseQty, base1.unit);
};

module.exports = {
  normalizeUnitName,
  areUnitsCompatible,
  toBaseUnit,
  fromBaseUnit,
  addQuantities
};
