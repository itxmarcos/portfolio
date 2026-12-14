import { useEffect } from 'react'

/** Keeps the browser tab title in step with the page being shown. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
