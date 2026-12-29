'use client';
import { useState } from 'react';
import { Aperture, AudioLines, Bell, ChevronDown, CircleHelp, Clapperboard, Clock3, CloudUpload, Crown, Film, FolderOpen, Image as ImageIcon, Layers3, Menu, Plus, Settings2, Sparkles, WandSparkles, X, Zap } from 'lucide-react';

type Mode = 'Text to video' | 'Image to video' | 'Frames to video';
export default function Home() {
  const [mode,setMode] = useState<Mode>('Text to video');
  const [prompt,setPrompt] = useState('');
  const [model,setModel] = useState('Novix Video Model');
  const [ratio,setRatio] = useState('16:9');
  const [duration,setDuration] = useState('8 seconds');
  const [file,setFile] = useState<string>('');
  const [notice,setNotice] = useState('');
  const [menu,setMenu] = useState(false);
  
async function generate() {
  if (!prompt.trim()) {
    setNotice('Please enter a video prompt.');
    return;
  }

  setNotice('Submitting video request...');

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        duration: Number.parseInt(duration, 10) || 5,
        aspectRatio: ratio
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Video request failed');
    }

    setNotice(
      `Video request submitted! Project ID: ${data.projectId}`
    );
  } catch (error) {
    setNotice(
      error instanceof Error ? error.message : 'Something went wrong.'
    );
  }
}

  return <main className="shell">
    <aside className={`sidebar ${menu?'open':''}`}>
      <div className="brand"><div className="brand-mark"><Aperture size={22}/></div><span>NOVIX <b>AI</b></span><button className="close-menu" onClick={()=>setMenu(false)}><X/></button></div>
      <button className="new-btn" onClick={()=>{setMode('Text to video');setPrompt('');setNotice('New creation started.')}}><Plus size={18}/> New creation</button>
      <div className="nav-label">WORKSPACE</div>
      <a className="nav active"><WandSparkles size={18}/> Create video</a><a className="nav"><Film size={18}/> My creations <span className="nav-count">0</span></a><a className="nav"><FolderOpen size={18}/> Assets</a>
      <div className="nav-label space-top">TOOLS</div><a className="nav"><Sparkles size={18}/> Prompt assistant <span className="soon">Soon</span></a><a className="nav"><Layers3 size={18}/> Scene builder <span className="soon">Soon</span></a>
      <div className="side-bottom"><div className="credits"><div className="credit-head"><span>Free plan</span><span>0 / 30 credits</span></div><div className="meter"><i/></div><p>Free credits are a demo allowance. Real generation requires a connected provider.</p><button onClick={()=>setNotice('Plan upgrades will be enabled after billing setup.')}>Explore plans <Crown size={14}/></button></div><a className="nav"><Settings2 size={18}/> Settings</a><a className="nav"><CircleHelp size={18}/> Help center</a><div className="profile"><div className="avatar">N</div><div><b>Novix Creator</b><small>Free workspace</small></div><ChevronDown size={16}/></div></div>
    </aside>
    {menu && <div className="scrim" onClick={()=>setMenu(false)}/>}
    <section className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMenu(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>Create video</b></div><div className="top-actions"><span className="status"><i/> All systems ready</span><button className="icon-btn"><Bell size={18}/></button><div className="top-avatar">N</div></div></header>
      <div className="content"><div className="welcome"><div><div className="eyebrow"><Sparkles size={14}/> YOUR CREATIVE STUDIO</div><h1>Bring your ideas<br/><em>to life.</em></h1><p>Describe your vision. Create something extraordinary.</p></div><div className="welcome-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="art-ring"><Aperture size={66}/></div><span className="art-tag">IMAGINE · CREATE · INSPIRE</span></div></div>
      <div className="studio-grid"><section className="panel creator"><div className="panel-title"><div><span className="step">01</span><h2>Create your video</h2></div><span className="beta">STUDIO</span></div>
        <div className="mode-tabs">{(['Text to video','Image to video','Frames to video'] as Mode[]).map((m,i)=><button key={m} className={mode===m?'selected':''} onClick={()=>{setMode(m);setNotice('')}}>{i===0?<Clapperboard size={16}/>:i===1?<ImageIcon size={16}/>:<Layers3 size={16}/>}<span>{m}</span></button>)}</div>
        <label className="field-label">{mode==='Text to video'?'Describe your video':mode==='Image to video'?'Describe how your image should move':'Describe the transition between frames'}</label>
        <div className="prompt-wrap"><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder={mode==='Text to video'?'A cinematic shot of a futuristic city at sunset, golden light reflecting on glass towers...':mode==='Image to video'?'A gentle camera push-in, flowing hair and soft sunlight...':'A smooth cinematic transition from the opening frame to the final frame...'} maxLength={1200}/><div className="prompt-foot"><span>{prompt.length}/1200</span><button onClick={()=>setPrompt('Cinematic camera movement, realistic lighting, highly detailed textures, smooth motion, professional film look.')}><WandSparkles size={14}/> Enhance prompt</button></div></div>
        {mode!=='Text to video' && <div className="upload-grid">{(mode==='Image to video'?['Starting image']:['First frame','Last frame']).map(label=><label className="upload" key={label}><input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]?.name||'')} /><CloudUpload size={21}/><b>{file||label}</b><small>Click to upload · PNG or JPG</small></label>)}</div>}
        <div className="settings-row"><div className="setting"><label>AI MODEL</label><div className="select-wrap"><select value={model} onChange={e=>setModel(e.target.value)}><option>Novix Video Model</option><option>Google Veo (API required)</option><option>Runway (API required)</option></select><ChevronDown size={14}/></div></div><div className="setting"><label>ASPECT RATIO</label><div className="select-wrap"><select value={ratio} onChange={e=>setRatio(e.target.value)}><option>16:9</option><option>9:16</option><option>1:1</option></select><ChevronDown size={14}/></div></div><div className="setting"><label>DURATION</label><div className="select-wrap"><select value={duration} onChange={e=>setDuration(e.target.value)}><option>8 seconds</option><option>5 seconds</option><option>10 seconds</option></select><ChevronDown size={14}/></div></div></div>
        <button className="generate" onClick={generate}><Sparkles size={18}/> Generate video <span>→</span></button>{notice&&<div className="notice">{notice}</div>}<p className="disclaimer">Video generation is in demo mode until an AI provider API is connected.</p>
      </section>
      <aside className="right-column"><section className="panel preview"><div className="panel-title"><div><span className="step">02</span><h2>Preview</h2></div><span className="live-dot">● READY</span></div><div className="preview-box"><div className="preview-stars">✦　·　✧</div><div className="preview-center"><div className="play-icon"><Film size={25}/></div><b>Your canvas awaits</b><span>Your generated video will appear here.</span></div><div className="preview-corner">NOVIX AI STUDIO</div></div><div className="preview-meta"><span><Clock3 size={14}/> No videos yet</span><span>{ratio} · {duration}</span></div></section>
      <section className="panel quick"><div className="panel-title"><div><span className="step">03</span><h2>Quick start</h2></div></div><button onClick={()=>{setMode('Text to video');setPrompt('A majestic eagle soaring above misty mountain peaks at sunrise, cinematic drone camera, golden light.')}}><div className="quick-icon purple"><WandSparkles size={17}/></div><span><b>Text to video</b><small>Turn a prompt into a scene</small></span><span className="arrow">↗</span></button><button onClick={()=>setMode('Image to video')}><div className="quick-icon blue"><ImageIcon size={17}/></div><span><b>Animate an image</b><small>Bring a still image to life</small></span><span className="arrow">↗</span></button></section></aside></div>
      <footer><span>© 2026 NOVIX AI</span><span>Made for creators, powered by imagination.</span><span>Version 0.1 · Preview</span></footer>
      </div>
    </section>
  </main>
}
