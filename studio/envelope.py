"""Derive 20 mouth-opening samples per second from the existing narration."""
import json, subprocess, pathlib
import numpy as np
root=pathlib.Path(__file__).resolve().parent
samples=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(root.parent/'public/intro.mp3'),'-ac','1','-ar','16000','-f','f32le','-']),dtype='<f4')
frames=np.pad(samples,(0,800-len(samples)%800)).reshape(-1,800)
energy=np.sqrt(np.mean(frames**2,axis=1))
opening=np.clip((energy-.008)/np.percentile(energy,92),0,1)**.65
(root/'speech.json').write_text(json.dumps([round(float(n),3) for n in opening])+'\n')
