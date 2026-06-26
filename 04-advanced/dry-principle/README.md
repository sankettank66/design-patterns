# DRY (Don't Repeat Yourself)

## Intent
Every piece of knowledge must have a single, unambiguous, authoritative representation within a system

## Also Known As
Once and Only Once, Single Source of Truth

## Applicability
When you find yourself copying and pasting code or logic

## Structure: BEFORE vs AFTER

### BEFORE (Duplicated Code)
```typescript
function formatUserAddress(user: User): string {
  let addr = `${user.street}, ${user.city}`;
  if (user.state) addr += `, ${user.state}`;
  addr += ` ${user.zip}`;
  return addr;
}

function formatCompanyAddress(company: Company): string {
  let addr = `${company.street}, ${company.city}`;
  if (company.state) addr += `, ${company.state}`;
  addr += ` ${company.zip}`;
  return addr;
}
```

### AFTER (Refactored)
```typescript
function formatAddress(street: string, city: string, state: string, zip: string): string {
  let addr = `${street}, ${city}`;
  if (state) addr += `, ${state}`;
  addr += ` ${zip}`;
  return addr;
}

function formatUserAddress(user: User): string {
  return formatAddress(user.street, user.city, user.state, user.zip);
}

function formatCompanyAddress(company: Company): string {
  return formatAddress(company.street, company.city, company.state, company.zip);
}
```

## Pros
- Easier maintenance
- Fewer bugs
- Consistent behavior

## Cons
- Over-abstraction can harm readability
- Premature extraction

## Example
Extract duplicated validation logic into a utility function
