import http from './http'

export const votesApi = {
  getAll: () => http.get('/Votes').then((r) => r.data),
  getById: (id) => http.get(`/Votes/${id}`).then((r) => r.data),
  create: (payload) => http.post('/Votes', payload).then((r) => r.data),
  remove: (id) => http.delete(`/Votes/${id}`).then((r) => r.data),
}
