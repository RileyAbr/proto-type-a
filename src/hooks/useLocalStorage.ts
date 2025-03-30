import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react'

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState(initialValue)
  // We will use this flag to trigger the reading from localStorage
  const [firstLoadDone, setFirstLoadDone] = useState(false)

  // Use an effect hook in order to prevent SSR inconsistencies and errors.
  // This will update the state with the value from the local storage after
  // the first initial value is applied.
  useEffect(() => {
    const fromLocal = () => {
      if (typeof window === 'undefined') {
        return initialValue
      }
      try {
        const item = window.localStorage.getItem(key)
        return item ? JSON.parse(item) : initialValue
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error(error)
        return initialValue
      }
    }

    // Set the value from localStorage
    setStoredValue(fromLocal)
    // First load is done
    setFirstLoadDone(true)
  }, [initialValue, key])

  // Instead of replacing the setState function, react to changes.
  // Whenever the state value changes, save it in the local storage.
  useEffect(() => {
    // If it's the first load, don't store the value.
    // Otherwise, the initial value will overwrite the local storage.
    if (!firstLoadDone) {
      return
    }

    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(storedValue))
        window.dispatchEvent(new Event('storage'))
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error)
    }
  }, [storedValue, firstLoadDone, key])

  // Check if the value in localStorage changed via the window dispatch event
  const handleStorageChange = useCallback(
    (event: StorageEvent) => {
      if ((event as StorageEvent).key && (event as StorageEvent).key !== key) {
        return
      }
      const item = window.localStorage.getItem(key)
      setStoredValue(item ? JSON.parse(item) : initialValue)
    },
    [initialValue, key],
  )

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorageChange)
  }

  // Return the original useState functions
  return [storedValue, setStoredValue]
}
