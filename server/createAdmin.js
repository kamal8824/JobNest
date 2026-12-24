
require('dotenv').config()

const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const readline = require('readline')
const User = require('./models/User')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

const ask = (question) =>
  new Promise((resolve) => rl.question(question, resolve))

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    const name = await ask('Admin name: ')
    const email = (await ask('Admin email: ')).trim().toLowerCase()
    const password = await ask('Admin password: ')

    const existing = await User.findOne({ email })

    if (existing) {
      console.log('This email is already registered.')
      return
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    await User.create({
      name,
      email,
      password: hashedPassword,
      role: 'admin',
    })

    console.log('Admin account created successfully!')
  } catch (error) {
    console.error(error.message)
  } finally {
    rl.close()
    await mongoose.disconnect()
  }
}

createAdmin()
