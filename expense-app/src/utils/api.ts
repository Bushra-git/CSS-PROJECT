import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
})

export async function fetchJson<T>(url: string) {
  const { data } = await api.get<T>(url)
  return data
}

export async function postJson<T, B = unknown>(url: string, body: B) {
  const { data } = await api.post<T>(url, body)
  return data
}
