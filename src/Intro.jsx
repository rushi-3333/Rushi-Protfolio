import { useEffect, useRef, useState } from 'react'

const lines = [
  'Hi, I’m Rushendra Sai. I study computer science and data science at CMR Engineering College.',
  'I built an AI interview coach, a comparison tool called Astrae, and an event planner called Move-Ment.',
  'Explore my projects, check out my hackathon wins, or send me a message!',
]

export default function Intro() {
  const film = useRef(null)
  const voice = useRef(null)
  const [line, setLine] = useState(0)
  const [muted, setMuted] = useState(true)
  const [finished, setFinished] = useState(false)
  const [paused, setPaused] = useState(true)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const video = film.current
    const audio = voice.current
    let active = true
    function start() {
      if (video.paused || video.ended || !active) return
      audio.currentTime = video.currentTime
      audio.play().catch(()=>{})
    }
    function stop() { audio.pause() }
    function sync() {
      const t = video.currentTime
      setLine(t < 6 ? 0 : t < 13 ? 1 : 2)
      if (!audio.paused && Math.abs(audio.currentTime-t) > .32) audio.currentTime=t
    }
    const events={playing:start, waiting:stop, pause:stop, timeupdate:sync}
    for(const [event,fn] of Object.entries(events)) video.addEventListener(event,fn)
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting && video.currentTime>0 && !video.ended) video.pause()
    })
    observer.observe(video)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches && !location.hash.replace('#home','')){
      video.play().catch(()=>{if(active) setPaused(true)})
    }
    return ()=>{
      active=false
      observer.disconnect()
      for(const [event,fn] of Object.entries(events)) video.removeEventListener(event,fn)
      video.pause()
      audio.pause()
    }
  },[])
  function play(){
    if(finished) film.current.currentTime=0
    film.current.play().catch(()=>setFailed(true))
    voice.current.currentTime=film.current.currentTime
    voice.current.play().catch(()=>{})
  }
  return <figure className="studio">
    <video ref={film} muted playsInline poster="./desk.jpg" src="./hello.mp4"
      aria-label="A 3D version of Rushi steps away from his laptop and waves"
      onPlaying={()=>{setFinished(false);setPaused(false)}} onPause={()=>setPaused(true)}
      onEnded={()=>{voice.current.pause();setFinished(true)}} onError={()=>setFailed(true)}/>
    <audio ref={voice} src="./intro.mp3" preload="auto" onPlaying={()=>setMuted(false)} onPause={()=>setMuted(true)}/>
    <figcaption>
      <div className="sound">
        <small>Meet Rushi · 19s</small>
        {failed ? <a href="./intro.mp3">Listen to intro</a> : <>
          {!paused && !finished && <button onClick={()=>muted ? play() : voice.current.pause()}>{muted?'Sound on':'Mute'}</button>}
          <button onClick={()=>finished || paused ? play() : film.current.pause()}>{finished?'Replay':paused?'Play':'Pause'}</button>
        </>}
      </div>
      <div>{lines[line]}</div>
    </figcaption>
  </figure>
}
