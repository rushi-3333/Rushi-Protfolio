import {createPortal} from 'react-dom'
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
  const [done,setDone]=useState(false)
  const [motion]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(()=>{
    if(done) return
    const video=film.current
    const audio=voice.current
    const start=performance.now()
    let active=true
    let blocked=false
    let silentVideo=false

    function elapsed(){
      if(!audio.paused && audio.readyState>=2) return audio.currentTime
      if(motion && !silentVideo) return video.currentTime
      return (performance.now()-start)/1000
    }
    function sync(){
      if(!active) return
      const t=elapsed()
      setLine(t<6?0:t<13?1:2)
      if(t>=19 || audio.ended || (video.ended && audio.paused)){
        setDone(true)
        return
      }
      if(motion && !silentVideo && video.readyState>=2 && !video.seeking &&
         Math.abs(video.currentTime-t)>.35) video.currentTime=t
    }
    function narrate(){
      blocked=false
      audio.play().catch(error=>{
        if(active && error.name==='NotAllowedError') blocked=true
      })
    }
    function retry(event){
      if(!active || !blocked || !event.isTrusted || event.target.closest?.('.stopIntro') ||
         audio.ended || video.ended || elapsed()>=19) return
      audio.currentTime=elapsed()
      narrate()
    }
    // The captioned video starts independently of browser audio permission.
    if(motion){
      video.muted=true
      video.play().catch(()=>{silentVideo=true})
    }
    audio.muted=false
    narrate()
    const timer=setInterval(sync,125)
    const gestures=['click','keydown','touchend']
    gestures.forEach(type=>document.addEventListener(type,retry))
    return ()=>{
      active=false
      clearInterval(timer)
      gestures.forEach(type=>document.removeEventListener(type,retry))
      audio.pause()
      video.pause()
    }
  },[done,motion])

  function stop(){
    film.current.pause()
    voice.current.pause()
    setDone(true)
  }

  return <figure className="studio">
    <video ref={film} autoPlay={motion && !done} muted playsInline preload="auto"
      poster="./desk.jpg" src="./hello.mp4" disablePictureInPicture
      aria-label="A 3D version of Rushi steps away from his laptop and waves"/>
    <audio ref={voice} src="./intro.mp3" preload="auto" onEnded={()=>setDone(true)}/>
    <figcaption>
      <div className="sound"><small>Meet Rushi · 19s</small></div>
      <div>{lines[line]}</div>
    </figcaption>
    {!done && soundSlot && createPortal(
      <button type="button" className="stopIntro" aria-label="Stop introduction" onClick={stop}>
        <span aria-hidden="true"/>Stop
      </button>,soundSlot)}
  </figure>
}
