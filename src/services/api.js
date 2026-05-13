import axios from 'axios'

const BASE_URL = 'https://restcountries.com/v3.1'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
})

export const fetchAllCountries = async () => {
  const response = await api.get('/all', {
    params: {
      fields: 'name,flags,capital,population,region,cca3,area,continents,latlng',
    },
  })
  return response.data
}

export const fetchCountryByCode = async (code) => {
  const response = await api.get(`/alpha/${code}`)
  return response.data[0]
}

export default api
