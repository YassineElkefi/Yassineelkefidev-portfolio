/* eslint-disable react/prop-types */
import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()
const FONT_OPTIONS = ['plex', 'lora', 'dm-sans']
const WALLPAPER_OPTIONS = ['aurora', 'ocean', 'dusk', 'sand']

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

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')
  const setThemeMode = (mode) => setTheme(mode === 'light' ? 'light' : 'dark')

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setThemeMode, font, setFont, wallpaper, setWallpaper }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)