import { apiFetch } from '../utils/apiClient'
import {
  useCallback,
  useEffect,
  useState,
} from 'react'

const TIMEOUT_MS = 90000

function useApi(url) {
  const [data, setData] = useState(null)

  const [loading, setLoading] = useState(
    Boolean(url)
  )

  const [error, setError] = useState('')

  const [refreshCount, setRefreshCount] = useState(0)

  const refetch = useCallback(() => {
    setRefreshCount((current) => current + 1)
  }, [])

  useEffect(() => {
    let active = true
    let timeoutId
    let timedOut = false

    const controller = new AbortController()

    if (!url) {
      setData(null)
      setLoading(false)
      setError('')

      return () => {
        active = false
        controller.abort()
      }
    }

    async function load() {
      setLoading(true)
      setError('')
      setData(null)

      try {
        const request = async () => {
          const response = await apiFetch(url, {
            signal: controller.signal,
          })

          const result = await response.json()

          return {
            response,
            result,
          }
        }

        const timeout = new Promise((_, reject) => {
          timeoutId = setTimeout(() => {
            timedOut = true

            controller.abort()

            reject(new Error('TIMEOUT'))
          }, TIMEOUT_MS)
        })

        const { response, result } = await Promise.race([
          request(),
          timeout,
        ])

        if (!active) {
          return
        }

        if (response.ok) {
          setData(result)
        } else {
          setError(
            result?.error ||
              'Ocurrió un error al consultar la API.'
          )
        }
      } catch {
        if (active) {
          if (timedOut) {
            setError(
              'La API tardó demasiado en responder. ' +
                'Intenta nuevamente.'
            )
          } else {
            setError(
              'No se pudo consultar la API. ' +
                'Comprueba tu conexión a internet ' +
                'e intenta nuevamente.'
            )
          }
        }
      } finally {
        clearTimeout(timeoutId)

        if (active) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      active = false

      clearTimeout(timeoutId)

      controller.abort()
    }
  }, [url, refreshCount])

  return {
    data,
    loading,
    error,
    refetch,
  }
}

export default useApi
