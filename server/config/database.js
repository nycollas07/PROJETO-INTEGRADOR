import { Sequelize } from 'sequelize'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Configuração do Sequelize com SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  define: {
    timestamps: true,
    underscored: false,
  }
})

const connectDB = async () => {
  try {
    await sequelize.authenticate()
    console.log('✅ SQLite Database Connected')
    
    // Sincronizar modelos (criar tabelas se não existirem)
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' })
    console.log('✅ Database synchronized')
  } catch (error) {
    console.error(`❌ Error: ${error.message}`)
    process.exit(1)
  }
}

export { sequelize, connectDB }
export default connectDB
