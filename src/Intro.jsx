import {createPortal} from 'react-dom'
import { FiVolume2, FiVolumeX } from 'react-icons/fi'
import { useEffect, useRef, useState } from 'react'

const lines = [
  'Hi, I’m Rushendra Sai. I study computer science and data science at CMR Engineering College.',
  'I built an AI interview coach, a comparison tool called Astrae, and an event planner called Move-Ment.',
  'Explore my projects, check out my hackathon wins, or send me a message!',
]

export default function Intro({soundSlot}) {
  const film=useRef(null)
  const voice=useRef(null)
  const [line,setLine]=useState(0)
  const [audible,setAudible]=useState(false)
  const [done,setDone]=useState(false)

  useEffect(()=>{
    const video=film.current
    const audio=voice.current
    const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
    // Narration has its own clock. Scrolling or video buffering must not interrupt it.
    function sync(){
      const speaking=!audio.paused && !audio.ended
      const t=speaking ? audio.currentTime : video.currentTime
      setLine(t<6?0:t<13?1:2)
      if(speaking && motion && video.readyState>=2 && !video.seeking &&
         Math.abs(video.currentTime-t)>.45) video.currentTime=t
    }
    audio.addEventListener('timeupdate',sync)
    video.addEventListener('timeupdate',sync)
    if(motion) video.play().catch(()=>{})
    audio.play().catch(()=>{})
    return ()=>{
      audio.removeEventListener('timeupdate',sync)
      video.removeEventListener('timeupdate',sync)
      audio.pause()
      video.pause()
    }
  },[])

  function toggle(){
    const audio=voice.current
    if(!audio.paused){
      audio.muted=!audio.muted
      setAudible(!audio.muted)
      return
    }
    // A user gesture may be required for sound. Give them the full introduction.
    audio.muted=false
    audio.currentTime=0
    audio.play().catch(()=>setAudible(false))
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      film.current.currentTime=0
      film.current.play().catch(()=>{})
    }
  }
  return <figure className="studio">
    <video ref={film} muted playsInline poster="./desk.jpg" src="./hello.mp4"
      aria-label="A 3D version of Rushi steps away from his laptop and waves"/>
    <audio ref={voice} src="./intro.mp3" preload="auto"
      onPlaying={e=>setAudible(!e.currentTarget.muted)} onPause={()=>setAudible(false)}
      onEnded={()=>setDone(true)} />
    <figcaption>
      <div className="sound"><small>Meet Rushi · 19s</small></div>
      <div>{lines[line]}</div>
    </figcaption>
    {!done && soundSlot && createPortal(<button className="soundToggle" aria-label={audible?'Sound off':'Sound on'} title={audible?'Sound off':'Sound on'} onClick={toggle}>
      {audible?<><FiVolume2/> <span>Sound off</span></>:<><FiVolumeX/> <span>Sound on</span></>}
    </button>,soundSlot)}
  </figure>
}
