import http from './http'

export const electionsApi = {
  getAll: () => http.get('/Elections').then((r) => r.data),
  getById: (id) => http.get(`/Elections/${id}`).then((r) => r.data),
  search: (name) => http.get(`/Elections/search/${encodeURIComponent(name)}`).then((r) => r.data),
  create: (payload) => http.post('/Elections', payload).then((r) => r.data),
  update: (payload) => http.put('/Elections', payload).then((r) => r.data),
  remove: (id) => http.delete(`/Elections/${id}`).then((r) => r.data),
}
