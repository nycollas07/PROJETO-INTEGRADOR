import { DataTypes, Model } from 'sequelize'
import { sequelize } from '../config/database.js'

class Address extends Model {}

Address.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'users', key: 'id' }
  },
  type: {
    type: DataTypes.ENUM('home', 'work', 'other'),
    defaultValue: 'home'
  },
  cep: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      is: { args: /^\d{5}-?\d{3}$/, msg: 'CEP inválido' }
    }
  },
  street: {
    type: DataTypes.STRING,
    allowNull: false
  },
  number: {
    type: DataTypes.STRING,
    allowNull: false
  },
  complement: {
    type: DataTypes.STRING
  },
  neighborhood: {
    type: DataTypes.STRING,
    allowNull: false
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false
  },
  state: {
    type: DataTypes.STRING,
    allowNull: false
  },
  isDefault: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  sequelize,
  modelName: 'Address',
  tableName: 'addresses',
  timestamps: true,
  hooks: {
    beforeSave: async (address) => {
      if (address.isDefault) {
        await Address.update(
          { isDefault: false },
          { where: { userId: address.userId, id: { [sequelize.Sequelize.Op.ne]: address.id } } }
        )
      }
    }
  }
})

export default Address
