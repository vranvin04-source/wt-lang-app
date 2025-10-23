import React from 'react'
import useAppStore from '../../store/useAppStore'
import VideoPlayer from '../VideoPlayer/VideoPlayer'
import './VideoList.css'
import { useTranslation } from 'react-i18next'

export default function VideoList() {
  const { t } = useTranslation()
  const selected = useAppStore(s => s.selectedLanguage)
  const videos = useAppStore(s => s.videos)
  const deleteVideo = useAppStore(s => s.deleteVideo)

  const filteredVideos = React.useMemo(
    () => videos.filter(v => v.lang === selected),
    [videos, selected]
  )

  if (filteredVideos.length === 0) {
    return <div className="card">{t('noVideos')}</div>
  }

  return (
    <div className="video-list">
      {filteredVideos.map(v => (
        <div key={v.id} className="video-item card">
          <div className="space-between">
            <div className="small">
              <strong>{v.title}</strong>
              <div className="small">{v.byUser ? t('uploadedByYou') : ''}</div>
            </div>
            <button className="button small" onClick={() => deleteVideo(v.id)}>
              {t('delete')}
            </button>
          </div>
          <VideoPlayer url={v.url} title={v.title} />
        </div>
      ))}
    </div>
  )
}
