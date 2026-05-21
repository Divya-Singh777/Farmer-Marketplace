const express = require("express")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const Joi = require("joi")
const { supabase } = require("../config/supabase")
const { authenticateToken } = require("../middleware/auth")

const router = express.Router()

// Validation schemas
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("buyer", "farmer").required(),
  phone: Joi.string().optional(),
  address: Joi.string().optional(),
})

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
})

// Generate JWT token
const generateToken = (userId, email, role) => {
  return jwt.sign({ userId, email, role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" })
}

// Register new user
router.post("/register", async (req, res) => {
  try {
    const { error: validationError, value } = registerSchema.validate(req.body)
    if (validationError) {
      return res.status(400).json({ error: validationError.details[0].message })
    }

    const { name, email, password, role, phone, address } = value

    // Check if user already exists
    const { data: existingUser } = await supabase.from("users").select("id").eq("email", email).single()

    if (existingUser) {
      return res.status(409).json({ error: "User already exists with this email" })
    }

    // Hash password
    const saltRounds = 12
    const passwordHash = await bcrypt.hash(password, saltRounds)

    // Create user
    const { data: user, error } = await supabase
      .from("users")
      .insert([
        {
          name,
          email,
          password_hash: passwordHash,
          role,
          phone,
          address,
          is_active: true,
          created_at: new Date().toISOString(),
        },
      ])
      .select("id, name, email, role, phone, address, created_at")
      .single()

    if (error) {
      console.error("Registration error:", error)
      return res.status(500).json({ error: "Failed to create user" })
    }

    // Generate token
    const token = generateToken(user.id, user.email, user.role)

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address,
        createdAt: user.created_at,
      },
      token,
    })
  } catch (error) {
    console.error("Registration error:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

// Login user
router.post("/login", async (req, res) => {
  try {
    const { error: validationError, value } = loginSchema.validate(req.body)
    if (validationError) {
      return res.status(400).json({ error: validationError.details[0].message })
    }

    const { email, password } = value

    // Find user
    const { data: user, error } = await supabase
      .from("users")
      .select("id, name, email, role, password_hash, is_active, phone, address")
      .eq("email", email)
      .single()

    if (error || !user) {
      return res.status(401).json({ error: "Invalid email or password" })
    }

    if (!user.is_active) {
      return res.status(403).json({ error: "Account suspended. Contact support." })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash)
    if (!isValidPassword) {
      return res.status(401).json({ error: "Invalid email or password" })
    }

    // Generate token
    const token = generateToken(user.id, user.email, user.role)

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        address: user.address,
      },
      token,
    })
  } catch (error) {
    console.error("Login error:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

// Get current user profile
router.get("/profile", authenticateToken, async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from("users")
      .select("id, name, email, role, phone, address, created_at, updated_at")
      .eq("id", req.user.id)
      .single()

    if (error) {
      return res.status(404).json({ error: "User not found" })
    }

    res.json({ user })
  } catch (error) {
    console.error("Profile fetch error:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

// Update user profile
router.put("/profile", authenticateToken, async (req, res) => {
  try {
    const updateSchema = Joi.object({
      name: Joi.string().min(2).max(50).optional(),
      phone: Joi.string().optional(),
      address: Joi.string().optional(),
    })

    const { error: validationError, value } = updateSchema.validate(req.body)
    if (validationError) {
      return res.status(400).json({ error: validationError.details[0].message })
    }

    const { data: user, error } = await supabase
      .from("users")
      .update({
        ...value,
        updated_at: new Date().toISOString(),
      })
      .eq("id", req.user.id)
      .select("id, name, email, role, phone, address, updated_at")
      .single()

    if (error) {
      return res.status(500).json({ error: "Failed to update profile" })
    }

    res.json({
      message: "Profile updated successfully",
      user,
    })
  } catch (error) {
    console.error("Profile update error:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

// Refresh token
router.post("/refresh", authenticateToken, async (req, res) => {
  try {
    const token = generateToken(req.user.id, req.user.email, req.user.role)
    res.json({ token })
  } catch (error) {
    console.error("Token refresh error:", error)
    res.status(500).json({ error: "Internal server error" })
  }
})

module.exports = router
