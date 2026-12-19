import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [error, setError] = useState('');

  function stop() {
    stream.current?.getTracks().forEach(track => track.stop());
    stream.current = null;
    if (video.current) video.current.srcObject = null;
    setActive(false);
  }

  useEffect(() => () => { stream.current?.getTracks().forEach(track => track.stop()); }, []);

  async function start() {
    setError('');
    try {
      const camera = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      stream.current = camera;
      if (video.current) video.current.srcObject = camera;
      setActive(true);
    } catch {
      setError('Camera access could not be started. Check your browser permissions and try again.');
    }
  }

  return <main><header><a className="brand" href="/">EN<span>·</span>LIPRECO</a><a href="https://dilegardia.com">Dilegardia ↗</a></header>
    <section className="intro"><p className="eyebrow">A VISUAL SPEECH EXPERIMENT</p><h1>See what<br/><em>you say.</em></h1><p>Exploring how machines understand English through the movement of your lips.</p></section>
    <section className="workspace"><div className="camera"><video ref={video} autoPlay muted playsInline aria-label="Camera preview"/><div className="camera-label">{active ? '● CAMERA ON' : '○ CAMERA OFF'}</div>{!active && <div className="placeholder">Your camera preview<br/><span>will appear here</span></div>}</div><div className="panel"><p className="eyebrow">LIVE TRANSCRIPT</p><h2>Your words,<br/>in view.</h2><p className="status">The lip-reading model is being integrated. Camera preview is available now.</p><div className="actions"><button onClick={active ? stop : start}>{active ? 'Stop camera' : 'Start camera'} <span>↗</span></button><p>Video only · No microphone access</p></div>{error && <p role="alert" className="error">{error}</p>}</div></section><footer><span>ENLIPRECO / RESEARCH IN PROGRESS</span><span>BUILT FOR CURIOSITY</span></footer></main>;
}

createRoot(document.getElementById('root')!).render(<App />);
