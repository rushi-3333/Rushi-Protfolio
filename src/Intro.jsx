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
  const [sound,setSound]=useState('on')
  const [done,setDone]=useState(false)

  useEffect(()=>{
    const video=film.current
    const audio=voice.current
    const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
    let active=true
    function sync(){
      const speaking=!audio.paused && !audio.ended
      const t=speaking ? audio.currentTime : video.currentTime
      setLine(t<6?0:t<13?1:2)
      if(speaking && motion && video.readyState>=2 && !video.seeking &&
         Math.abs(video.currentTime-t)>.45) video.currentTime=t
    }
    function retry(event){
      if(event.target.closest?.('.soundToggle') || audio.muted || audio.ended ||
          !audio.paused || video.ended || !event.isTrusted) return
      audio.currentTime=video.currentTime
      audio.play().catch(()=>{})
    }
    function detach(){
      document.removeEventListener('click',retry)
      document.removeEventListener('keydown',retry)
    }
    audio.addEventListener('playing',detach)
    audio.addEventListener('timeupdate',sync)
    video.addEventListener('timeupdate',sync)
    audio.muted=false
    audio.play().catch(error=>{
      if(!active) return
      setSound('blocked')
      if(error.name==='NotAllowedError'){
        document.addEventListener('click',retry)
        document.addEventListener('keydown',retry)
      }
    })
    if(motion) video.play().catch(()=>{})
    return ()=>{
      active=false
      detach()
      audio.removeEventListener('playing',detach)
      audio.removeEventListener('timeupdate',sync)
      video.removeEventListener('timeupdate',sync)
      audio.pause()
      video.pause()
    }
  },[])

  function toggle(){
    const audio=voice.current
    audio.muted=sound==='on'
    setSound(audio.muted?'off':'on')
    if(!audio.muted && audio.paused){
      const video=film.current
      audio.currentTime=video.ended?0:video.currentTime
      audio.play().catch(()=>setSound('blocked'))
      if(video.ended && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        video.play().catch(()=>{})
      }
    }
  }
  const label=sound==='blocked'?'Enable sound':sound==='on'?'Sound on':'Sound off'
  return <figure className="studio">
    <video ref={film} muted playsInline poster="./desk.jpg" src="./hello.mp4"
      aria-label="A 3D version of Rushi steps away from his laptop and waves"/>
    <audio ref={voice} src="./intro.mp3" preload="auto"
      onPlaying={e=>setSound(e.currentTarget.muted?'off':'on')}
      onEnded={()=>setDone(true)} />
    <figcaption>
      <div className="sound"><small>Meet Rushi · 19s</small></div>
      <div>{lines[line]}</div>
    </figcaption>
    {!done && soundSlot && createPortal(<button className="soundToggle" aria-label={label} aria-pressed={sound==='on'} title={sound==='on'?'Mute introduction':'Enable sound'} onClick={toggle}>
      {sound==='on'?<FiVolume2/>:<FiVolumeX/>}<span>{label}</span>
    </button>,soundSlot)}
  </figure>
}
