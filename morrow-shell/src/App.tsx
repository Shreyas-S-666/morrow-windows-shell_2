import { useEffect, useMemo, useState } from "react";
import {
  Activity, AppWindow, Bell, Bluetooth, CalendarDays, Check, ChevronDown, Command,
  Cpu, Folder, Gauge, Grid2X2, HardDrive, Headphones, LayoutDashboard, Music2,
  Pause, Play, Plus, Power, Search, Settings2, ShieldCheck, SkipBack, SkipForward,
  Sparkles, Sun, Volume2, Wifi, X, Zap
} from "lucide-react";

type Panel = "overview" | "widgets" | "settings" | "files" | "audio";
const apps = [
  { name: "Browser", icon: "◉", color: "blue" }, { name: "Files", icon: "▰", color: "amber" },
  { name: "Terminal", icon: ">_", color: "green" }, { name: "Studio", icon: "✳", color: "pink" },
  { name: "Settings", icon: "⚙", color: "slate" }
];
const initialTasks = ["Review project architecture", "Tune desktop workspace", "Back up important files"];

function App() {
  const [panel, setPanel] = useState<Panel>("overview");
  const [isIslandOpen, setIslandOpen] = useState(false);
  const [isPlaying, setPlaying] = useState(true);
  const [volume, setVolume] = useState(68);
  const [brightness, setBrightness] = useState(78);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [done, setDone] = useState<string[]>([]);
  const [accent, setAccent] = useState("violet");
  const [clock, setClock] = useState(new Date());
  const [notifications, setNotifications] = useState(true);
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [toast, setToast] = useState("");
  useEffect(() => { const t = setInterval(() => setClock(new Date()), 1000); return () => clearInterval(t); }, []);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2400); return () => clearTimeout(t); }, [toast]);
  const time = clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const date = clock.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  const filteredApps = useMemo(() => apps.filter(a => a.name.toLowerCase().includes(query.toLowerCase())), [query]);

  const notify = (message: string) => setToast(message);
  const addTask = () => { if (newTask.trim()) { setTasks([...tasks, newTask.trim()]); setNewTask(""); } };
  const toggleTask = (task: string) => setDone(done.includes(task) ? done.filter(t => t !== task) : [...done, task]);

  return <div className={`desktop accent-${accent}`}>
    <div className="wallpaper-glow glow-one" /><div className="wallpaper-glow glow-two" />
    <header className="topbar">
      <div className="brand"><div className="brand-mark"><span /></div><span>MORROW</span><span className="brand-divider" /><span className="workspace-name">Personal workspace</span></div>
      <button className={`island ${isIslandOpen ? "expanded" : ""}`} onClick={() => setIslandOpen(!isIslandOpen)}>
        <span className="island-pulse" /><span className="island-track"><span className="track-art"><Music2 size={15}/></span><span><b>Midnight City</b><small>M83 · Hurry Up, We're Dreaming</small></span></span>
        <span className="island-control" onClick={e => { e.stopPropagation(); setPlaying(!isPlaying); }}>{isPlaying ? <Pause size={14}/> : <Play size={14}/>}</span>
        {isIslandOpen && <span className="island-expanded"><span className="waveform">{Array.from({length:22},(_,i)=><i key={i} style={{height:`${10+(i*17)%27}px`}} />)}</span><span className="island-actions"><SkipBack size={15}/><span>{isPlaying ? "Playing" : "Paused"}</span><SkipForward size={15}/></span></span>}
      </button>
      <div className="top-actions"><button className="icon-button" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Search size={16}/></button><button className="icon-button" onClick={() => setPanel("settings")} aria-label="Settings"><Settings2 size={16}/></button><div className="top-date"><span>{time}</span><small>{date}</small></div><button className="avatar" onClick={() => notify("Good to see you again.")}>S</button></div>
    </header>

    {searchOpen && <div className="search-popover"><div className="search-input"><Search size={17}/><input autoFocus placeholder="Search apps and actions..." value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>e.key==="Escape"&&setSearchOpen(false)}/><kbd>ESC</kbd></div><div className="search-results">{filteredApps.map(a=><button key={a.name} onClick={()=>{setSearchOpen(false);notify(`${a.name} launcher is a demo action.`)}}><span className={`app-glyph ${a.color}`}>{a.icon}</span>{a.name}<span className="result-open">Open ↗</span></button>)}{filteredApps.length===0&&<p>No matching apps</p>}</div></div>}

    <main className="workspace">
      <aside className="sidebar glass">
        <div className="sidebar-label">WORKSPACE</div>
        <button className={panel==="overview"?"nav-item active":"nav-item"} onClick={()=>setPanel("overview")}><LayoutDashboard size={17}/>Overview</button>
        <button className={panel==="widgets"?"nav-item active":"nav-item"} onClick={()=>setPanel("widgets")}><Grid2X2 size={17}/>Widgets<span className="nav-count">4</span></button>
        <button className={panel==="files"?"nav-item active":"nav-item"} onClick={()=>setPanel("files")}><Folder size={17}/>Quick files</button>
        <button className={panel==="audio"?"nav-item active":"nav-item"} onClick={()=>setPanel("audio")}><Headphones size={17}/>Audio centre</button>
        <div className="sidebar-label second-label">SYSTEM</div>
        <button className={panel==="settings"?"nav-item active":"nav-item"} onClick={()=>setPanel("settings")}><Settings2 size={17}/>Settings</button>
        <div className="sidebar-bottom"><div className="online-indicator"><span/> All systems looking good</div><div className="version">MORROW PREVIEW <span>0.1.0</span></div></div>
      </aside>

      <section className="content">
        {panel==="overview" && <>
          <div className="greeting-row"><div><div className="eyebrow"><Sparkles size={13}/> YOUR SPACE, YOUR PACE</div><h1>Good afternoon<span className="accent-dot">.</span></h1><p className="muted">A calmer place to get things done.</p></div><button className="outline-button" onClick={()=>setPanel("widgets")}><Plus size={15}/> Add widget</button></div>
          <div className="hero-grid">
            <div className="hero-card glass"><div className="hero-top"><span className="card-kicker">FOCUS SESSION</span><span className="live-tag"><i/> READY</span></div><div className="focus-time">25<span>:</span>00</div><div className="focus-caption">Make room for deep work.</div><div className="focus-bottom"><button className="primary-button" onClick={()=>notify("Focus timer started — timer integration is next.")}><Play size={15} fill="currentColor"/> Start focus</button><span className="focus-hint"><Command size={12}/> + <span>K</span> to search</span></div><div className="hero-orb"/></div>
            <div className="weather-card glass"><div className="weather-head"><span className="card-kicker">LOCAL WEATHER</span><Sun size={17}/></div><div className="weather-temp">29°<span> C</span></div><div className="weather-desc">Partly cloudy</div><div className="weather-location">Chennai, IN <span>·</span> Feels like 33°</div><div className="weather-footer"><span>H 32°</span><span>L 25°</span><span>Humidity 72%</span></div></div>
          </div>
          <div className="section-heading"><div><h2>At a glance</h2><p>Your system, without the noise.</p></div><button className="text-button" onClick={()=>setPanel("widgets")}>View all <span>↗</span></button></div>
          <div className="stats-grid">
            <div className="stat-card glass"><div className="stat-head"><span>PROCESSOR</span><Cpu size={16}/></div><div className="stat-value">12<span>%</span></div><div className="meter"><i style={{width:"12%"}}/></div><small>Utilisation <b>Low</b></small></div>
            <div className="stat-card glass"><div className="stat-head"><span>MEMORY</span><Activity size={16}/></div><div className="stat-value">8.2<span> GB</span></div><div className="meter"><i style={{width:"48%"}}/></div><small>Of 16 GB <b>Healthy</b></small></div>
            <div className="stat-card glass"><div className="stat-head"><span>STORAGE</span><HardDrive size={16}/></div><div className="stat-value">246<span> GB</span></div><div className="meter"><i style={{width:"36%"}}/></div><small>Of 1 TB <b>Plenty of room</b></small></div>
            <div className="stat-card glass"><div className="stat-head"><span>UPTIME</span><Gauge size={16}/></div><div className="stat-value">04<span>h</span> 28<span>m</span></div><div className="uptime-dots"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><small>Since last restart <b>Stable</b></small></div>
          </div>
          <div className="lower-grid">
            <div className="tasks-card glass"><div className="section-heading compact"><div><h2>Today's focus</h2><p>{done.length} of {tasks.length} completed</p></div><span className="task-progress">{Math.round(done.length/Math.max(tasks.length,1)*100)}%</span></div><div className="task-list">{tasks.map(task=><button className={`task-row ${done.includes(task)?"task-done":""}`} key={task} onClick={()=>toggleTask(task)}><span className="check-circle">{done.includes(task)&&<Check size={12}/>}</span><span>{task}</span></button>)}</div><form className="add-task" onSubmit={e=>{e.preventDefault();addTask()}}><Plus size={15}/><input value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="Add a task..." /><button type="submit">Add</button></form></div>
            <div className="quick-card glass"><div className="section-heading compact"><div><h2>Quick settings</h2><p>Frequently used controls</p></div><button className="dots" onClick={()=>setPanel("settings")}>•••</button></div><div className="quick-grid"><button className={wifi?"quick-tile selected":"quick-tile"} onClick={()=>setWifi(!wifi)}><Wifi size={18}/><span>Wi-Fi</span><small>{wifi?"Connected":"Off"}</small></button><button className={bluetooth?"quick-tile selected":"quick-tile"} onClick={()=>setBluetooth(!bluetooth)}><Bluetooth size={18}/><span>Bluetooth</span><small>{bluetooth?"On":"Off"}</small></button><button className={notifications?"quick-tile selected":"quick-tile"} onClick={()=>setNotifications(!notifications)}><Bell size={18}/><span>Alerts</span><small>{notifications?"Enabled":"Muted"}</small></button><button className="quick-tile" onClick={()=>setPanel("audio")}><Volume2 size={18}/><span>Audio</span><small>{volume}% volume</small></button></div></div>
          </div>
        </>}
        {panel==="widgets" && <><div className="page-title"><div className="eyebrow"><Grid2X2 size={13}/> PERSONALISE</div><h1>Your widgets<span className="accent-dot">.</span></h1><p className="muted">A modular glance at what matters.</p></div><div className="widget-grid"><div className="widget-card glass"><CalendarDays/><h3>Calendar</h3><strong>{clock.toLocaleDateString([], {day:"numeric",month:"long"})}</strong><p>Nothing scheduled today.</p></div><div className="widget-card glass"><Activity/><h3>System pulse</h3><strong>Running smoothly</strong><p>All monitored resources are within normal range.</p></div><div className="widget-card glass"><Music2/><h3>Now playing</h3><strong>Midnight City</strong><p>M83 · Hurry Up, We're Dreaming</p><button className="small-action" onClick={()=>setPlaying(!isPlaying)}>{isPlaying?<Pause size={13}/>:<Play size={13}/>} {isPlaying?"Pause":"Play"}</button></div><div className="widget-card glass add-widget" onClick={()=>notify("Widget marketplace is planned for a later milestone.")}><Plus/><h3>Add a widget</h3><p>More glanceable tools, coming soon.</p></div></div></>}
        {panel==="files" && <><div className="page-title"><div className="eyebrow"><Folder size={13}/> SHORTCUTS</div><h1>Quick files<span className="accent-dot">.</span></h1><p className="muted">A home for the places you visit often.</p></div><div className="file-list glass">{["Desktop","Downloads","Documents","Pictures","Projects"].map((f,i)=><button key={f} onClick={()=>notify(`Native folder opening will be wired through Tauri: ${f}`)}><span className="file-icon"><Folder size={18}/></span><span><b>{f}</b><small>{["Your desktop items","Recently downloaded files","Work and personal documents","Images and screenshots","Development workspaces"][i]}</small></span><span className="file-arrow">↗</span></button>)}</div><p className="hint-line"><ShieldCheck size={14}/> Folder shortcuts become native Windows actions in the Tauri build.</p></>}
        {panel==="audio" && <><div className="page-title"><div className="eyebrow"><Headphones size={13}/> SOUND CONTROL</div><h1>Audio centre<span className="accent-dot">.</span></h1><p className="muted">A single place for your listening setup.</p></div><div className="audio-panel glass"><div className="audio-now"><div className="album-art"><Music2 size={30}/></div><div><small>NOW PLAYING</small><h2>Midnight City</h2><p>M83 · Hurry Up, We're Dreaming</p></div><button className="play-button" onClick={()=>setPlaying(!isPlaying)}>{isPlaying?<Pause/>:<Play/>}</button></div><div className="audio-controls"><button><SkipBack/></button><button className="play-button large" onClick={()=>setPlaying(!isPlaying)}>{isPlaying?<Pause/>:<Play/>}</button><button><SkipForward/></button></div><div className="slider-row"><Volume2 size={17}/><input type="range" min="0" max="100" value={volume} onChange={e=>setVolume(Number(e.target.value))}/><b>{volume}%</b></div><div className="device-row"><Headphones size={17}/><span><b>Default output</b><small>Native device selection coming with Windows integration</small></span><ChevronDown size={16}/></div></div></>}
        {panel==="settings" && <><div className="page-title"><div className="eyebrow"><Settings2 size={13}/> PREFERENCES</div><h1>Make it yours<span className="accent-dot">.</span></h1><p className="muted">Small details, exactly how you like them.</p></div><div className="settings-layout"><div className="settings-card glass"><h2>Appearance</h2><p>Choose your accent colour.</p><div className="accent-options">{["violet","cyan","orange","rose","lime"].map(c=><button key={c} className={`swatch ${c} ${accent===c?"chosen":""}`} onClick={()=>setAccent(c)} aria-label={`${c} accent`}>{accent===c&&<Check size={14}/>}</button>)}</div><div className="setting-line"><span><b>Reduce motion</b><small>Prefer calmer transitions</small></span><span className="toggle"><i/></span></div><div className="setting-line"><span><b>Launch on startup</b><small>Start Morrow when you sign in</small></span><span className="toggle"><i/></span></div></div><div className="settings-card glass"><h2>System</h2><p>Desktop integration status.</p><div className="integration-row"><span><AppWindow/> Desktop shell</span><b className="status-pill">Preview mode</b></div><div className="integration-row"><span><Zap/> Native Windows APIs</span><b className="status-pill pending">Not connected</b></div><div className="integration-row"><span><ShieldCheck/> Safe fallback</span><b className="status-pill">Enabled</b></div></div></div></>}
      </section>
    </main>

    <div className="dock-wrap"><nav className="dock glass">{apps.map(a=><button key={a.name} className="dock-app" title={a.name} onClick={()=>a.name==="Settings"?setPanel("settings"):a.name==="Files"?setPanel("files"):notify(`${a.name} launch will be connected to Windows.`)}><span className={`app-glyph ${a.color}`}>{a.icon}</span><i/></button>)}<span className="dock-separator"/><button className="dock-app" title="All apps" onClick={()=>setSearchOpen(true)}><span className="all-apps"><Grid2X2 size={19}/></span></button><button className="dock-app power" title="Power options" onClick={()=>notify("Power actions require native Windows integration.")}><Power size={18}/></button></nav></div>
    <div className="toast" data-show={!!toast}><Check size={15}/>{toast}</div>
    <div className="desktop-note">MORROW DESKTOP CONCEPT <span>·</span> Native Windows features are progressively integrated</div>
  </div>;
}
export default App;