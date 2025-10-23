import React from 'react'
import './VideoPlayer.css'


function extractYouTubeId(url){
  if(!url) return null
  
  const regex = /(?:youtube(?:-nocookie)?\.com\/(?:.*v=|v\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/i
  const m = url.match(regex)
  if(m && m[1]) return m[1]
  
  if(/^[-_a-zA-Z0-9]{6,}$/.test(url)) return url
  return null
}

export default function VideoPlayer({ url, title }){
  const id = extractYouTubeId(url)
  if(!id) return <div className="card">Invalid YouTube URL</div>

  const src = `https://www.youtube.com/embed/${id}`
  return (
    <div className="video-player card">
      {title && <div className="video-title">{title}</div>}
      <div className="video-wrap">
        <iframe
          title={title || 'video'}
          src={src}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}