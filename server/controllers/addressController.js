import Address from '../models/Address.js'
import axios from 'axios'

export const getAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({ user: req.user._id }).sort({ isDefault: -1, createdAt: -1 })
    res.json({ success: true, data: addresses })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const createAddress = async (req, res) => {
  try {
    const address = await Address.create({ ...req.body, user: req.user._id })
    res.status(201).json({ success: true, data: address })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const updateAddress = async (req, res) => {
  try {
    const address = await Address.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    )
    if (!address) {
      return res.status(404).json({ success: false, error: 'Endereço não encontrado' })
    }
    res.json({ success: true, data: address })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const deleteAddress = async (req, res) => {
  try {
    const address = await Address.findOneAndDelete({ _id: req.params.id, user: req.user._id })
    if (!address) {
      return res.status(404).json({ success: false, error: 'Endereço não encontrado' })
    }
    res.json({ success: true, message: 'Endereço removido' })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
}

export const validateCEP = async (req, res) => {
  try {
    const { cep } = req.params
    const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)
    
    if (response.data.erro) {
      return res.status(404).json({ success: false, error: 'CEP não encontrado' })
    }

    res.json({
      success: true,
      data: {
        street: response.data.logradouro,
        neighborhood: response.data.bairro,
        city: response.data.localidade,
        state: response.data.uf
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, error: 'Erro ao validar CEP' })
  }
}
