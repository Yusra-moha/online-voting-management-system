import http from './http'

export const candidatesApi = {
  getAll: () => http.get('/Candidates').then((r) => r.data),
  getById: (id) => http.get(`/Candidates/${id}`).then((r) => r.data),
  search: (name) => http.get(`/Candidates/search/${encodeURIComponent(name)}`).then((r) => r.data),
  create: (payload) => http.post('/Candidates', payload).then((r) => r.data),
  update: (payload) => http.put('/Candidates', payload).then((r) => r.data),
  remove: (id) => http.delete(`/Candidates/${id}`).then((r) => r.data),
}
