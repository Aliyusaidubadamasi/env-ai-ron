export function initTheme() {
  const saved = localStorage.getItem('envairon_theme') || 'light'
  document.documentElement.setAttribute('data-theme', saved)
  return saved
}

export function setTheme(theme) {
  localStorage.setItem('envairon_theme', theme)
  document.documentElement.setAttribute('data-theme', theme)
}
