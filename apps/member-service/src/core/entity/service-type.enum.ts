export enum ServiceType {
  FREE = 'free',
  HALF_PRICE = 'half-price',
  FULL_PRICE = 'full-price',
}

export function serviceTypeFromValue(value: string): ServiceType {
  const lowerValue = value.toLowerCase();
  const upperValue = value.toUpperCase();

  const valueMatch = Object.values(ServiceType).find((type) => type === lowerValue);
  if (valueMatch) return valueMatch as ServiceType;

  const keyMatch = Object.keys(ServiceType).find((key) => key === upperValue);
  if (keyMatch) return ServiceType[keyMatch as keyof typeof ServiceType];

  throw new Error(`Unknown enum value: '${value}'`);
}