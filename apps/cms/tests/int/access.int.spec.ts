import { describe, expect, it } from 'vitest'
import type { User } from '@repo/types/payload-types'
import { admin, anyone, checkRole, user } from '../../src/payload/collections/users/access'

describe('Payload access rules', () => {
  const adminUser: User = {
    id: 1,
    roles: ['admin'],
    updatedAt: '',
    createdAt: '',
    email: 'admin@example.com',
    username: 'admin',
    collection: 'users',
  }
  const regularUser: User = {
    id: 2,
    roles: ['user'],
    updatedAt: '',
    createdAt: '',
    email: 'user@example.com',
    username: 'user',
    collection: 'users',
  }

  it('recognizes admin roles and denies missing roles', () => {
    expect(checkRole(['admin'], adminUser)).toBe(true)
    expect(checkRole(['admin'], regularUser)).toBe(false)
  })

  it('allows public reads and restricts admin writes', () => {
    expect(anyone({ req: { user: null } } as never)).toBe(true)
    expect(admin({ req: { user: null } } as never)).toBe(false)
    expect(admin({ req: { user: adminUser } } as never)).toBe(true)
    expect(admin({ req: { user: regularUser } } as never)).toBe(false)
  })

  it('allows authenticated users to read their own records', () => {
    expect(user({ req: { user: adminUser } } as never)).toBe(true)
    expect(user({ req: { user: regularUser } } as never)).toEqual({
      id: { equals: regularUser.id },
    })
    expect(user({ req: { user: null } } as never)).toBe(false)
  })
})
