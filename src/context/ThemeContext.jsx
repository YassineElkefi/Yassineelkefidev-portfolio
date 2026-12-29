/* eslint-disable react/prop-types */
import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()
const FONT_OPTIONS = ['plex', 'lora', 'dm-sans']
const WALLPAPER_OPTIONS = ['aurora', 'ocean', 'dusk', 'sand']
const OS_THEME_OPTIONS = ['day', 'night']
const OS_SKIN_OPTIONS = ['field', 'monolith', 'cockpit', 'phosphor', 'candy']

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark'
  })
  const [font, setFont] = useState(() => {
    const savedFont = localStorage.getItem('portfolio-font')
    return FONT_OPTIONS.includes(savedFont) ? savedFont : 'plex'
  })
  const [wallpaper, setWallpaper] = useState(() => {
    const savedWallpaper = localStorage.getItem('portfolio-wallpaper')
    return WALLPAPER_OPTIONS.includes(savedWallpaper) ? savedWallpaper : 'aurora'
  })
  const [osTheme, setOsTheme] = useState(() => {
    const savedOsTheme = localStorage.getItem('yassine-os-theme')
    return OS_THEME_OPTIONS.includes(savedOsTheme) ? savedOsTheme : 'day'
  })
  const [osSkin, setOsSkin] = useState(() => {
    const savedSkin = localStorage.getItem('yassine-os-skin')
    return OS_SKIN_OPTIONS.includes(savedSkin) ? savedSkin : 'field'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-font', font)
    localStorage.setItem('portfolio-font', font)
  }, [font])

  useEffect(() => {
    document.documentElement.setAttribute('data-wallpaper', wallpaper)
    localStorage.setItem('portfolio-wallpaper', wallpaper)
  }, [wallpaper])

  useEffect(() => {
    document.documentElement.setAttribute('data-os-theme', osTheme)
    localStorage.setItem('yassine-os-theme', osTheme)
  }, [osTheme])

  useEffect(() => {
    document.documentElement.setAttribute('data-os-skin', osSkin)
    localStorage.setItem('yassine-os-skin', osSkin)
  }, [osSkin])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')
  const setThemeMode = (mode) => setTheme(mode === 'light' ? 'light' : 'dark')
  const setOsThemeMode = (mode) => setOsTheme(mode === 'night' ? 'night' : 'day')

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setThemeMode, osTheme, setOsThemeMode, osSkin, setOsSkin, font, setFont, wallpaper, setWallpaper }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)