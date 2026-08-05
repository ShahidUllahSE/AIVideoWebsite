import { apiDelay } from './client'
import type { PlanId, User } from '@/types/app'
import { PLAN_EDIT_QUOTA } from '@/types/app'

const USERS_KEY = 'clipai_users'
const SESSION_KEY = 'clipai_session'

function readUsers(): Array<User & { password: string }> {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]') as Array<
      User & { password: string }
    >
  } catch {
    return []
  }
}

function writeUsers(users: Array<User & { password: string }>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function publicUser(user: User & { password?: string }): User {
  const { password: _p, ...rest } = user as User & { password?: string }
  return rest
}

function createId() {
  return crypto.randomUUID()
}

export const authApi = {
  async register(input: {
    name: string
    email: string
    password: string
    planId?: PlanId
  }): Promise<User> {
    await apiDelay(500)
    const users = readUsers()
    const email = input.email.trim().toLowerCase()
    if (users.some((u) => u.email === email)) {
      throw new Error('An account with this email already exists.')
    }
    if (input.password.length < 6) {
      throw new Error('Password must be at least 6 characters.')
    }
    const planId = input.planId ?? 'basic'
    const user: User & { password: string } = {
      id: createId(),
      name: input.name.trim(),
      email,
      password: input.password,
      planId,
      remainingEdits: PLAN_EDIT_QUOTA[planId],
      billingStatus: 'active',
      emailVerified: false,
    }
    users.push(user)
    writeUsers(users)
    localStorage.setItem(SESSION_KEY, user.id)
    return publicUser(user)
  },

  async login(input: { email: string; password: string }): Promise<User> {
    await apiDelay(400)
    const users = readUsers()
    const email = input.email.trim().toLowerCase()
    const user = users.find((u) => u.email === email)
    if (!user || user.password !== input.password) {
      throw new Error('Invalid email or password.')
    }
    localStorage.setItem(SESSION_KEY, user.id)
    return publicUser(user)
  },

  async logout(): Promise<void> {
    await apiDelay(150)
    localStorage.removeItem(SESSION_KEY)
  },

  async getSession(): Promise<User | null> {
    await apiDelay(100)
    const id = localStorage.getItem(SESSION_KEY)
    if (!id) return null
    const user = readUsers().find((u) => u.id === id)
    return user ? publicUser(user) : null
  },

  async updateProfile(input: {
    name?: string
    email?: string
  }): Promise<User> {
    await apiDelay(400)
    const id = localStorage.getItem(SESSION_KEY)
    if (!id) throw new Error('Not signed in.')
    const users = readUsers()
    const idx = users.findIndex((u) => u.id === id)
    if (idx < 0) throw new Error('User not found.')
    if (input.name) users[idx].name = input.name.trim()
    if (input.email) {
      const email = input.email.trim().toLowerCase()
      if (users.some((u, i) => i !== idx && u.email === email)) {
        throw new Error('Email already in use.')
      }
      users[idx].email = email
    }
    writeUsers(users)
    return publicUser(users[idx])
  },

  async changePassword(input: {
    currentPassword: string
    newPassword: string
  }): Promise<void> {
    await apiDelay(400)
    const id = localStorage.getItem(SESSION_KEY)
    if (!id) throw new Error('Not signed in.')
    const users = readUsers()
    const idx = users.findIndex((u) => u.id === id)
    if (idx < 0) throw new Error('User not found.')
    if (users[idx].password !== input.currentPassword) {
      throw new Error('Current password is incorrect.')
    }
    if (input.newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters.')
    }
    users[idx].password = input.newPassword
    writeUsers(users)
  },

  async requestPasswordReset(email: string): Promise<void> {
    await apiDelay(500)
    // Mock: always succeed (real API would email a token)
    void email
  },

  async setPlan(planId: PlanId): Promise<User> {
    await apiDelay(500)
    const id = localStorage.getItem(SESSION_KEY)
    if (!id) throw new Error('Not signed in.')
    const users = readUsers()
    const idx = users.findIndex((u) => u.id === id)
    if (idx < 0) throw new Error('User not found.')
    users[idx].planId = planId
    users[idx].remainingEdits = PLAN_EDIT_QUOTA[planId]
    users[idx].billingStatus = 'active'
    writeUsers(users)
    return publicUser(users[idx])
  },

  async cancelSubscription(): Promise<User> {
    await apiDelay(400)
    const id = localStorage.getItem(SESSION_KEY)
    if (!id) throw new Error('Not signed in.')
    const users = readUsers()
    const idx = users.findIndex((u) => u.id === id)
    if (idx < 0) throw new Error('User not found.')
    users[idx].billingStatus = 'canceled'
    writeUsers(users)
    return publicUser(users[idx])
  },

  /** Internal credit mutation used by projects mock */
  async useEditCredit(): Promise<User> {
    const id = localStorage.getItem(SESSION_KEY)
    if (!id) throw new Error('Not signed in.')
    const users = readUsers()
    const idx = users.findIndex((u) => u.id === id)
    if (idx < 0) throw new Error('User not found.')
    if (users[idx].planId !== 'unlimited' && users[idx].remainingEdits <= 0) {
      throw new Error('No edit credits remaining. Upgrade your plan.')
    }
    if (users[idx].planId !== 'unlimited') {
      users[idx].remainingEdits -= 1
    }
    writeUsers(users)
    return publicUser(users[idx])
  },

  async refreshUser(): Promise<User | null> {
    return this.getSession()
  },
}
