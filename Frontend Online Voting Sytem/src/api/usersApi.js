import http from './http'

export const usersApi = {
  getAll: () => http.get('/Users').then((r) => r.data),
  getById: (id) => http.get(`/Users/${id}`).then((r) => r.data),
  search: (name) => http.get(`/Users/search/${encodeURIComponent(name)}`).then((r) => r.data),
  create: (payload) => http.post('/Users', payload).then((r) => r.data),
  update: (payload) => http.put('/Users', payload).then((r) => r.data),
  remove: (id) => http.delete(`/Users/${id}`).then((r) => r.data),
}
