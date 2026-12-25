/* Tools and repos from the video "10 Github Repos To 10x Your AI Video Editing" (Matt Penny). */
const VIDEO="https://www.youtube.com/watch?v=zFlbP6Joh2k";
const sk=u=>`Install this skill for me: ${u}`;
const app=(n,u)=>`Help me set up ${n} on my computer: ${u}\nRead its README first. Tell me what my computer needs (system, graphics card, space). Then install it step by step and show me a first test.`;
const TOOLS=[
{name:"Rough Cut",kind:"Claude skill",t:34,repo:"https://github.com/matt-j-penny/rough-cut",local:"tools/rough-cut/",
 what:"Cuts out the silences, ums and bad takes from a talking video. You get a clean first edit.",
 how:"Gaps and repeated takes are found from a word by word transcript, then cut.",needs:"Claude Code, ffmpeg, a Deepgram key (for the transcript)",
 prompt:sk("https://github.com/matt-j-penny/rough-cut"),
 html:`<div class="bw"><div class="tp-tl"><i style="--k:14"></i><u></u><i style="--k:10"></i><u></u><i style="--k:16"></i><u></u><i style="--k:8"></i></div></div><div class="tp-lab">✂ Silences removed</div>`},
{name:"Free B-Roll",kind:"Claude skill",t:95,repo:"https://github.com/matt-j-penny/free-b-roll",local:"tools/free-b-roll/",
 what:"Finds free stock clips (Pixabay, Pexels, Unsplash) and puts them over your video as cutaways. Your voice keeps playing.",
 how:"It makes a shot list from what you say, then searches and inserts the clips.",needs:"Claude Code, python, free API keys from Pixabay or Pexels",
 prompt:sk("https://github.com/matt-j-penny/free-b-roll"),
 html:`<div class="tp-a"><div class="who"></div></div><div class="tp-b"><i></i></div><div class="tp-tag">B-ROLL</div><div class="tp-lab">🔊 Voice keeps playing</div>`},
{name:"Motion Graphics router",kind:"Claude skill",t:161,repo:"https://github.com/matt-j-penny/motion-graphics",local:"tools/motion-graphics/",
 what:"You describe a motion graphic. It picks the best tool for it (HyperFrames, Remotion, Three.js and more), installs it and makes it.",
 how:"It has a list of motion graphics repos and matches your idea to the best one.",needs:"Claude Code",
 prompt:sk("https://github.com/matt-j-penny/motion-graphics"),
 html:`<div class="c" style="align-content:center;gap:2cqw"><div class="tp-q">“a spinning 3D logo”</div><div class="tp-chips"><span>HyperFrames</span><span>Remotion</span><span>Three.js</span></div></div>`},
{name:"Storyboard",kind:"Claude skill",t:331,repo:"https://github.com/matt-j-penny/storyboard",local:"tools/storyboard/",
 what:"Makes a review page with one picture for each graphic in your video. You press Accept, Revise or New idea on each one.",
 how:"Your answers are saved, and Claude builds the graphics you accepted.",needs:"Claude Code, python, ffmpeg, a Deepgram key",
 prompt:sk("https://github.com/matt-j-penny/storyboard"),
 html:`<div class="bw"><div class="tp-sb">${[1,2,3,4,5,6].map(i=>`<div class="tp-f" style="--i:${i}"><b>B${i}</b></div>`).join("")}</div></div>`},
{name:"HyperFrames",kind:"App and framework",t:384,repo:"https://github.com/heygen-com/hyperframes",local:null,
 what:"Turns plain web code (HTML and CSS) into real MP4 video. Good for titles, lower thirds, captions and overlays. Claude can write the code for you.",
 how:"You describe a video. It builds a project that you can change down to the frame.",needs:"Node.js (free, Apache 2.0). Or use their free browser or desktop app.",
 prompt:sk("https://github.com/heygen-com/hyperframes")+"\n(It installs with: npx skills add heygen-com/hyperframes)",
 html:`<div class="tp-split"><pre class="tp-cd">&lt;h1 class="title"&gt;
  Big idea
&lt;/h1&gt;
&lt;style&gt;
  .title { animate: fade-up }
&lt;/style&gt;</pre><div class="tp-vid"><b>Big idea</b></div></div>`},
{name:"OpenScreen",kind:"Desktop app",t:466,repo:"https://github.com/getopenscreen/openscreen",local:null,
 what:"Records your screen and makes it look polished. It zooms in on clicks, smooths the cursor, adds a webcam bubble, captions, nice backgrounds and exports MP4 or GIF.",
 how:"Free and open source. An AI helper can edit the timeline when you ask in plain words.",needs:"Windows, Mac or Linux",
 prompt:app("OpenScreen","https://github.com/getopenscreen/openscreen"),
 html:`<div class="tp-zm"><div class="tp-w"><u></u><i></i><i></i><i></i><span class="tp-bt">Export</span></div><div class="tp-cur">➤</div></div>`},
{name:"Gaze Correction Cam",kind:"Mac app",t:521,repo:"https://github.com/WangWilly/gaze-correction-cam",local:null,
 what:"Fixes your eyes in real time so you look at the camera, even when you read notes or look at the screen.",
 how:"It is a virtual camera. Pick it as your camera in Zoom, OBS and similar apps.",needs:"Mac with macOS 14 or newer. It does not run on Windows.",
 prompt:app("Gaze Correction Camera","https://github.com/WangWilly/gaze-correction-cam"),
 html:`<div class="bw"><div class="tp-face"><i class="e"><b></b></i><i class="e"><b></b></i></div></div><div class="tp-lab"><span style="animation:tpl1 4s infinite">👀 Looking at notes</span><span style="animation:tpl2 4s infinite">✅ Looking at camera</span></div>`},
{name:"Robust Video Matting",kind:"AI model",t:564,repo:"https://github.com/PeterL1n/RobustVideoMatting",local:null,
 what:"Cuts a person out of a video with no green screen. Then you can put any background behind them. (This is called rotoscoping.)",
 how:"An AI model follows the person frame by frame. Works in real time on a good graphics card.",needs:"Python and ideally an NVIDIA graphics card. License: GPL-3.0",
 prompt:app("Robust Video Matting","https://github.com/PeterL1n/RobustVideoMatting"),
 html:`<div class="tp-bg"></div><div class="who"></div><div class="tp-lab">Person cut out. Any background.</div>`},
{name:"MMAudio",kind:"AI model",t:599,repo:"https://github.com/hkchengrex/MMAudio",local:null,
 what:"Makes sound effects that match your video, like a thud when something lands. You can also describe the sound in words.",
 how:"The AI watches the video and makes audio that lines up with each moment.",needs:"Python and a strong graphics card (tested on Linux)",
 prompt:app("MMAudio","https://github.com/hkchengrex/MMAudio"),
 html:`<div class="tp-ball"></div><div class="tp-gnd"></div><div class="tp-wv">${[3,6,9,12,8,11,5,9,4,7,3].map(h=>`<i style="--h:${h}"></i>`).join("")}</div><div class="tp-boom">💥 THUD</div>`},
{name:"ACE-Step 1.5",kind:"AI model",t:653,repo:"https://github.com/ace-step/ACE-Step-1.5",local:null,
 what:"Makes background music from a text prompt, like 'calm lofi beat with soft piano'. It can also add lyrics.",
 how:"Open source music AI that runs on your own computer.",needs:"Python and a graphics card (MIT license)",
 prompt:app("ACE-Step 1.5","https://github.com/ace-step/ACE-Step-1.5"),
 html:`<div class="c" style="align-content:center;gap:3cqw"><div class="tp-ty"><span>calm lofi beat, soft piano</span></div><div class="tp-eqw"><div class="eq" style="height:16cqw">${eqbars()}</div></div></div><div class="tp-lab">♪ Music made for you</div>`}
];
const MORE=[
["Remotion","https://github.com/remotion-dev/remotion","Videos made with React code. Good for data driven graphics."],
["lemo-opuscar","https://github.com/lemomo-ai/lemo-opuscar","66 film styles for titles and intros (paper cut, neon noir, ink wash)."],
["Three.js","https://github.com/mrdoob/three.js","Real 3D in the browser: product spins, logos, flythroughs."],
["React Three Rapier","https://github.com/pmndrs/react-three-rapier","Physics for 3D scenes: things that drop, bounce and stack."],
["Postprocessing","https://github.com/pmndrs/postprocessing","Cinematic looks for 3D: glow, blur, film grain."],
["pixelfx","https://github.com/patch-gg/pixelfx","244 pixel art effects: fire, magic, explosions, weather."],
["opus-video-prompts","https://github.com/joeseesun/opus-video-prompts","Ready prompts for 'viral' code-made visuals."],
["Claude Animation Base","https://github.com/JohnHeibel/ClaudeAnimationBase","Starter kit for hand-painted cartoon animation."],
["librosa","https://github.com/librosa/librosa","Finds the beat in music so your cuts can land on it."],
["video-shotcraft","https://github.com/Vincentwei1021/video-shotcraft","Plans shots and makes promo and launch videos."],
["Isometric explainers","https://github.com/vn-envy/isometric-explainers","Isometric diagrams that explain how something works."]
];
