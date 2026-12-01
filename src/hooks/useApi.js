import {
  useCallback,
  useEffect,
  useState,
} from 'react'

// PETPASS EC4 - CONEXION API PUBLICA
//
// Render Free puede tardar en iniciar
// despues de un periodo de inactividad.
//
// 90000 ms = 90 segundos.
//
// Este tiempo es un limite maximo.
// Si la API responde antes, continuamos
// inmediatamente.

const TIMEOUT_MS = 90000

function useApi(url) {
  const [data, setData] = useState(null)

  const [loading, setLoading] = useState(
    Boolean(url)
  )

  const [error, setError] = useState('')

  const [refreshCount, setRefreshCount] = useState(0)

  // Permite volver a consultar el mismo endpoint.
  const refetch = useCallback(() => {
    setRefreshCount((current) => current + 1)
  }, [])

  useEffect(() => {
    let active = true
    let timeoutId
    let timedOut = false

    const controller = new AbortController()

    // Cuando no existe una URL valida para consultar.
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
        // Realizar una unica peticion GET.
        const request = async () => {
          const response = await fetch(url, {
            signal: controller.signal,
          })

          const result = await response.json()

          return {
            response,
            result,
          }
        }

        // Tiempo maximo para recibir la respuesta.
        const timeout = new Promise((_, reject) => {
          timeoutId = setTimeout(() => {
            timedOut = true

            controller.abort()

            reject(new Error('TIMEOUT'))
          }, TIMEOUT_MS)
        })

        // Continuar con la primera respuesta:
        // resultado de la API o timeout.
        const { response, result } = await Promise.race([
          request(),
          timeout,
        ])

        // Evitar actualizar una pantalla desmontada.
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

    // Cancelar cuando cambia la URL
    // o se desmonta la pantalla.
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