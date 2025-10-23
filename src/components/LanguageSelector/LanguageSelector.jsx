import React from 'react'
import useAppStore from '../../store/useAppStore'
import './LanguageSelector.css'
import { useTranslation } from 'react-i18next'

const languageFlags = {
  en: '🇬🇧',
  es: '🇪🇸',
  fr: '🇫🇷',
  de: '🇩🇪'
}

export default function LanguageSelector() {
  const { t, i18n } = useTranslation()
  const languages = useAppStore(s => s.languages)
  const selected = useAppStore(s => s.selectedLanguage)
  const selectLanguage = useAppStore(s => s.selectLanguage)

  function handleSelect(code) {
    selectLanguage(code)
    i18n.changeLanguage(code)
  }

  return (
    <div className="card language-card">
      <label className="label">{t('selectLanguage')}</label>
      <div className="lang-list">
        {languages.map(l => (
          <button
            key={l.code}
            className={`lang-btn ${selected === l.code ? 'active' : ''}`}
            onClick={() => handleSelect(l.code)}
          >
            <span style={{ marginRight: 6 }}>{languageFlags[l.code]}</span>
            {l.name}
          </button>
        ))}
      </div>
    </div>
  )
}
