# YAGNI (You Ain't Gonna Need It) Principle

## Intent
Always implement things when you actually need them, never when you just foresee that you may need them.

## Origin
Extreme Programming (XP), by Ron Jeffries.

## Applicability
When you're tempted to add features "just in case" or build excessive abstraction layers that aren't required yet.

## Structure

### BEFORE - Over-engineered (speculative features)

```
User
├── id, name, email, passwordHash
├── Role (Admin, Editor, Viewer)
├── Permission system (canRead, canWrite, canDelete, etc.)
├── Audit logging (every action tracked to DB)
├── Notification service (email, SMS, in-app)
├── Profile with avatar, bio, social links, theme prefs
└── Session management, refresh tokens, MFA flags
```

### AFTER - Minimal viable solution

```
User
├── id
├── name
└── email
```

## Pros
- Faster delivery of working software
- Less code to maintain and debug
- Avoids wasted effort on unused features
- Lower overall complexity

## Cons
- Requires good refactoring skills to add features later
- May miss important extensibility points if not careful

## Example
Building a User class with role system, permissions, audit logging when all you need is simple user storage.
