import { ref, onMounted, onUnmounted } from 'vue'

export interface CryptoPrice {
  id: string
  symbol: string
  name: string
  priceUsd: string
  changePercent24Hr: string
}

export function useCryptoData() {
  const prices = ref<CryptoPrice[]>([])
  const isLoading = ref(true)
  const error = ref<string | null>(null)
  let intervalId: ReturnType<typeof setInterval> | null = null

  const fetchPrices = async () => {
    try {
      isLoading.value = true
      const apiBase = import.meta.env.VITE_API_BASE_URL ?? '/api/crypto'
      const response = await fetch(`${apiBase}/assets?ids=bitcoin,ethereum,solana&limit=3`)

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const json = await response.json()
      prices.value = json.data
      error.value = null
    } catch (e) {
      error.value = 'Could not fetch live prices'
      console.warn('[useCryptoData]', e)
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    fetchPrices()
    intervalId = setInterval(fetchPrices, 30_000)
  })

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId)
  })

  return { prices, isLoading, error, refresh: fetchPrices }
}
