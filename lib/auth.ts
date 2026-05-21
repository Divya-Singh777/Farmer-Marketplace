export type UserRole = "buyer" | "farmer" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
}

// Mock authentication - in real app this would connect to your backend
export const mockUsers: User[] = [
  {
    id: "1",
    email: "buyer@example.com",
    name: "John Buyer",
    role: "buyer",
  },
  {
    id: "2",
    email: "farmer@example.com",
    name: "Sarah Farmer",
    role: "farmer",
  },
  {
    id: "3",
    email: "admin@example.com",
    name: "Admin User",
    role: "admin",
  },
]

export const authenticateUser = async (email: string, password: string): Promise<User | null> => {
  // Mock authentication logic
  const user = mockUsers.find((u) => u.email === email)
  if (user && password === "password") {
    return user
  }
  return null
}

export const registerUser = async (
  email: string,
  password: string,
  name: string,
  role: UserRole,
): Promise<User | null> => {
  // Mock registration logic
  const newUser: User = {
    id: Date.now().toString(),
    email,
    name,
    role,
  }
  mockUsers.push(newUser)
  return newUser
}
