const API_BASE_URL = process.env.NEXT_PUBLIC_DJANGO_API_URL || "http://localhost:8000"
const API_ENDPOINT = `${API_BASE_URL}/api`

class ApiClient {
  private getAuthToken(): string | null {
    if (typeof window === "undefined") return null
    return sessionStorage.getItem("access_token") || localStorage.getItem("access_token")
  }

  private async refreshToken(): Promise<string | null> {
    const refreshToken = sessionStorage.getItem("refresh_token") || localStorage.getItem("refresh_token")

    if (!refreshToken) return null

    try {
      const response = await fetch(`${API_ENDPOINT}/token/refresh/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refresh: refreshToken,
        }),
      })

      if (!response.ok) throw new Error("Failed to refresh token")

      const data = await response.json()
      const storage = sessionStorage.getItem("access_token") ? sessionStorage : localStorage
      storage.setItem("access_token", data.access)

      return data.access
    } catch (error) {
      console.error("Error refreshing token:", error)
      return null
    }
  }

  async request(endpoint: string, options: RequestInit = {}): Promise<any> {
    const token = this.getAuthToken()

    console.log(`[API] Fazendo requisição para: ${API_ENDPOINT}${endpoint}`)
    console.log(`[API] Token presente: ${token ? 'Sim' : 'Não'}`)
    if (token) {
      console.log(`[API] Token (primeiros 20 chars): ${token.substring(0, 20)}...`)
    }

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    }

    console.log(`[API] Headers da requisição:`, config.headers)

    let response = await fetch(`${API_ENDPOINT}${endpoint}`, config)

    console.log(`[API] Status da resposta: ${response.status}`)
    console.log(`[API] URL completa: ${API_ENDPOINT}${endpoint}`)
    console.log(`[API] Headers da resposta:`, Object.fromEntries(response.headers.entries()))

    // Se o token expirou, tenta renovar
    if (response.status === 401 && token) {
      console.log(`[API] Token expirado, tentando renovar...`)
      const newToken = await this.refreshToken()

      if (newToken) {
        console.log(`[API] Token renovado com sucesso`)
        config.headers = {
          ...config.headers,
          Authorization: `Bearer ${newToken}`,
        }
        response = await fetch(`${API_ENDPOINT}${endpoint}`, config)
        console.log(`[API] Nova tentativa - Status: ${response.status}`)
      }
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error(`[API] Erro na requisição:`, {
        status: response.status,
        statusText: response.statusText,
        url: `${API_ENDPOINT}${endpoint}`,
        errorData
      })
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
    }

    console.log(`[API] Requisição bem-sucedida`)
    return response.json()
  }

  // Métodos específicos
  async get(endpoint: string) {
    return this.request(endpoint, { method: "GET" })
  }

  async post(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async put(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async patch(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }

  async delete(endpoint: string) {
    return this.request(endpoint, { method: "DELETE" })
  }
}

export const apiClient = new ApiClient()

// Funções específicas para parceiros
export const partnersApi = {
  getAll: (params?: Record<string, any>) => {
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : ""
    return apiClient.get(`/partners/${queryString}`)
  },

  getById: (id: string) => apiClient.get(`/partners/${id}/`),

  create: (data: any) => apiClient.post("/partners/", data),

  update: (id: string, data: any) => apiClient.put(`/partners/${id}/`, data),

  delete: (id: string) => apiClient.delete(`/partners/${id}/`),

  getDashboardMetrics: () => apiClient.get("/partners/dashboard_metrics/"),

  getGrowthData: () => apiClient.get("/partners/growth_data/"),

  getGrowthDataSimple: () => apiClient.get("/partners/growth_data_simple/"),

  getHistoricalData: () => apiClient.get("/partners/historical_data/"),

  testDashboard: () => apiClient.get("/partners/test_dashboard/"),

  testPublic: () => apiClient.get("/partners/test_public/"),

  testPartnerBasic: () => apiClient.get("/partners/test_partner_basic/"),

  getMetrics: (partnerId: string | number) => apiClient.get(`/partners/${partnerId}/metrics/`),
  addMetric: (partnerId: string | number, data: any) => apiClient.post(`/partners/${partnerId}/metrics/`, data),
}

export const performanceApi = {
  getAnnualAverage: (year: number) =>
    apiClient.get(`/partners/metrics/averages/annual/${year}/`),
}
