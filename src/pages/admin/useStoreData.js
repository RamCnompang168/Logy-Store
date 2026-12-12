import { useEffect, useReducer, useState } from 'react'
import { api, errorMessage } from '../../services/api'

export default function useStoreData(path, refreshInterval = 0) {
  const [revision, refresh] = useReducer((value) => value + 1, 0)
  const [result, setResult] = useState(null)
  useEffect(() => {
    const controller = new AbortController()
    let fetching = false
    async function load() {
      if (fetching) return
      fetching = true
      try {
        const { data } = await api.get(path, { signal: controller.signal })
        if (!controller.signal.aborted) setResult({ path, revision, data })
      } catch (error) {
        if (!controller.signal.aborted)
          setResult({ path, revision, error: errorMessage(error) })
      } finally {
        fetching = false
      }
    }
    load()
    const refreshVisible = () => {
      if (!document.hidden) load()
    }
    const interval =
      refreshInterval && window.setInterval(refreshVisible, refreshInterval)
    if (refreshInterval) window.addEventListener('focus', refreshVisible)
    return () => {
      controller.abort()
      window.clearInterval(interval)
      window.removeEventListener('focus', refreshVisible)
    }
  }, [path, revision, refreshInterval])
  const current =
    result?.path === path && result.revision === revision ? result : null
  return { data: current?.data, error: current?.error, refresh }
}
