import React from 'react'
import Home from './pages/Home'
import { useTranslation } from 'react-i18next'

export default function App() {
  const { t } = useTranslation()

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>{t('appTitle')}</h1>
      </header>
      <main>
        <Home />
      </main>
      <footer className="app-footer">© {new Date().getFullYear()} {t('appFooter')}</footer>
    </div>
  )
}