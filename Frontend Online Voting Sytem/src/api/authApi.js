import http from './http'

export const authApi = {
  getUsers: () => http.get('/Users').then((response) => response.data),
}
