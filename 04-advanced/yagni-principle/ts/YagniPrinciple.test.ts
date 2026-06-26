import { User, OverEngineeredUser } from './YagniPrinciple'

describe('YAGNI Principle', () => {
  describe('Simple User (YAGNI-compliant)', () => {
    it('should create a user with id, name and email', () => {
      const user = new User('1', 'Alice', 'alice@example.com')
      expect(user.id).toBe('1')
      expect(user.name).toBe('Alice')
      expect(user.email).toBe('alice@example.com')
    })

    it('should allow updating name', () => {
      const user = new User('2', 'Bob', 'bob@example.com')
      user.name = 'Robert'
      expect(user.name).toBe('Robert')
    })
  })

  describe('Over-engineered User (anti-pattern)', () => {
    it('should create with default role and permissions', () => {
      const user = new OverEngineeredUser('3', 'Charlie', 'charlie@example.com', 'hashed_pass')
      expect(user.role).toBe('viewer')
      expect(user.hasPermission('read')).toBe(true)
      expect(user.hasPermission('write')).toBe(false)
    })

    it('should log actions and send notifications', () => {
      const user = new OverEngineeredUser('4', 'Diana', 'diana@example.com', 'hashed_pass')
      user.changeRole('admin')
      expect(user.auditLog.length).toBe(1)
      expect(user.auditLog[0].action).toBe('role changed to admin')
    })
  })
})
