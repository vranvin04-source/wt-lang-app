import React, { useState } from 'react'
import LanguageSelector from '../components/LanguageSelector/LanguageSelector'
import VideoList from '../components/VideoList/VideoList'
import LanguageTest from '../components/LanguageTest/LanguageTest'
import useAppStore from '../store/useAppStore'
import { useTranslation } from 'react-i18next'
import './Home.css'

export default function Home() {
  const { t } = useTranslation()
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const selected = useAppStore(s => s.selectedLanguage)
  const addVideo = useAppStore(s => s.addVideo)

  function handleAdd(e) {
    e.preventDefault()
    if (!title.trim() || !url.trim()) return
    addVideo({ lang: selected, title, url })
    setTitle('')
    setUrl('')
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>{t('languageLearningApp')}</h1>
        <LanguageSelector />
      </header>

      <main className="app-main">
        <section className="add-video-section card">
          <h2>{t('addVideo')}</h2>
          <form onSubmit={handleAdd} className="add-video-form">
            <label>
              {t('videoTitle')}
              <input
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder={t('enterVideoTitle')}
                required
              />
            </label>

            <label>
              {t('videoUrl')}
              <input
                type="url"
                value={url}
                onChange={e => setUrl(e.target.value)}
                placeholder="https://youtu.be/..."
                required
              />
            </label>

            <button type="submit" className="btn-primary">
              {t('submit')}
            </button>
          </form>
        </section>

        <section className="videos-section card">
          <h2>{t('videosFor')} {selected.toUpperCase()}</h2>
          <VideoList />
        </section>

        <section className="test-section card">
          <h2>{t('testYourSkills')}</h2>
          <LanguageTest />
        </section>
      </main>
    </div>
  )
}
