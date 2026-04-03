import { useMediaQuery } from 'react-responsive'

// Create hook functions that can be used within components
export const useIsDesktop = () => useMediaQuery({ minWidth: 992 })
export const useIsMobile = () => useMediaQuery({ maxWidth: 767 })
export const useIsTablet = () => useMediaQuery({ minWidth: 768, maxWidth: 991 })
export const useIsNotMobile = () => useMediaQuery({ minWidth: 768 })

// Component wrappers that use the hooks internally
export const Desktop = ({ children }) => {
  const isDesktop = useMediaQuery({ minWidth: 992 })
  return isDesktop ? children : null
}

export const Tablet = ({ children }) => {
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 991 })
  return isTablet ? children : null
}

export const Mobile = ({ children }) => {
  const isMobile = useMediaQuery({ maxWidth: 767 })
  return isMobile ? children : null
}

export const Default = ({ children }) => {
  const isNotMobile = useMediaQuery({ minWidth: 768 })
  return isNotMobile ? children : null
}
