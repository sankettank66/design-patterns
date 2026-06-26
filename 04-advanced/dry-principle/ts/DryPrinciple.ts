interface HasAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
}

interface User extends HasAddress {
  name: string;
}

interface Company extends HasAddress {
  name: string;
}

function formatAddress(street: string, city: string, state: string, zip: string): string {
  let addr = `${street}, ${city}`;
  if (state) addr += `, ${state}`;
  addr += ` ${zip}`;
  return addr;
}

export function formatUserAddress(user: User): string {
  return formatAddress(user.street, user.city, user.state, user.zip);
}

export function formatCompanyAddress(company: Company): string {
  return formatAddress(company.street, company.city, company.state, company.zip);
}

export function validateNonEmpty(value: string, fieldName: string): void {
  if (!value || value.trim().length === 0) {
    throw new Error(`${fieldName} is required`);
  }
}

export function validateAddress(address: HasAddress): void {
  validateNonEmpty(address.street, "Street");
  validateNonEmpty(address.city, "City");
  validateNonEmpty(address.zip, "ZIP code");
}

export { HasAddress, User, Company };
