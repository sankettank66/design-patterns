// --- OVER-ENGINEERED (what NOT to do) ---

type Role = 'admin' | 'editor' | 'viewer'

interface Permission {
  canRead: boolean
  canWrite: boolean
  canDelete: boolean
}

interface AuditEntry {
  action: string
  timestamp: Date
  userId: string
}

class OverEngineeredUser {
  constructor(
    public id: string,
    public name: string,
    public email: string,
    private passwordHash: string,
    public role: Role = 'viewer',
    public permissions: Permission = { canRead: true, canWrite: false, canDelete: false },
    public auditLog: AuditEntry[] = [],
    public notificationsEnabled: boolean = true
  ) {}

  hasPermission(action: 'read' | 'write' | 'delete'): boolean {
    switch (action) {
      case 'read': return this.permissions.canRead
      case 'write': return this.permissions.canWrite
      case 'delete': return this.permissions.canDelete
    }
  }

  logAction(action: string): void {
    this.auditLog.push({ action, timestamp: new Date(), userId: this.id })
  }

  sendNotification(message: string): void {
    if (this.notificationsEnabled) {
      console.log(`[NOTIFICATION to ${this.email}]: ${message}`)
    }
  }

  changeRole(newRole: Role): void {
    this.role = newRole
    this.logAction(`role changed to ${newRole}`)
    this.sendNotification(`Your role has been changed to ${newRole}`)
  }
}

// --- SIMPLE / YAGNI-compliant (what you actually need now) ---

class User {
  constructor(
    public readonly id: string,
    public name: string,
    public readonly email: string
  ) {}
}

export { OverEngineeredUser, User }
