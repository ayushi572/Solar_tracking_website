import axios from 'axios'

//const api = axios.create({ baseURL: '/api', timeout: 15000 })

const api = axios.create({
  baseURL: 'https://solar-tracking-website.onrender.com/api',
  timeout: 15000,
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('solar_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('solar_token')
      if (!window.location.pathname.startsWith('/admin/login'))
        window.location.href = '/admin/login'
    }
    return Promise.reject(err)
  }
)

export default api

export const publicAPI = {
  getContent:      (section) => api.get('/content', { params: { section } }),
  getProjects:     (params)  => api.get('/projects', { params }),
  getCertificates: ()        => api.get('/certificates'),
  getReviews:      (params)  => api.get('/reviews', { params }),
  submitLead:      (data)    => api.post('/leads', data),
}

export const adminAPI = {
  getStats:       ()        => api.get('/stats/dashboard'),
  getLeads:       (p)       => api.get('/leads', { params: p }),
  updateLead:     (id, d)   => api.put(`/leads/${id}`, d),
  deleteLead:     (id)      => api.delete(`/leads/${id}`),
  exportLeads:    ()        => api.get('/leads/export', { responseType: 'blob' }),
  getAllProjects:  (p)       => api.get('/projects/all', { params: p }),
  createProject:  (fd)      => api.post('/projects', fd),
  updateProject:  (id, fd)  => api.put(`/projects/${id}`, fd),
  deleteProject:  (id)      => api.delete(`/projects/${id}`),
  getAllCerts:     (p)       => api.get('/certificates/all', { params: p }),
  createCert:     (fd)      => api.post('/certificates', fd),
  updateCert:     (id, fd)  => api.put(`/certificates/${id}`, fd),
  deleteCert:     (id)      => api.delete(`/certificates/${id}`),
  getAllReviews:   (p)       => api.get('/reviews/all', { params: p }),
  createReview:   (d)       => api.post('/reviews', d),
  updateReview:   (id, d)   => api.put(`/reviews/${id}`, d),
  deleteReview:   (id)      => api.delete(`/reviews/${id}`),
  refreshReviews: ()        => api.post('/reviews/refresh'),
  getContent:     ()        => api.get('/content'),
  updateContent:  (d)       => api.put('/content', d),
}
