/* Two more finds: the Freefall site and the video "This New FREE AI Editor Fixes Everything" (Jad M.H) */
const VIDEO3="https://www.youtube.com/watch?v=DT1e-Fo5SIU";
const TOOLS3=[
{name:"Freefall",kind:"Desktop app (free, MIT)",repo:"https://github.com/walidboulanouar/freefall",site:"https://walidboulanouar.github.io/freefall/",
 what:"A voice agent for your computer. You talk, it looks at the screen and clicks, types and scrolls in your apps. You could ask it to work inside an editor like CapCut or DaVinci.",
 needs:"Mac now. Windows and Linux are previews. Works with Claude, OpenAI, Gemini or free local models (Ollama). Ask before sending, deleting or paying.",
 prompt:"Help me set up Freefall: https://github.com/walidboulanouar/freefall\nI am on Windows (preview). Read the README, tell me the risks of letting an AI control my screen, then install it and set it to use a free local model with Ollama.",
 html:`<div class="c"><div class="tq-row" style="gap:5cqw"><div class="t3-mic">🎙</div><div class="t3-win"><i></i><i></i><u class="t3-bt">Export</u><div class="t3-cur">➤</div></div></div></div><div class="tp-lab">“Export my video” → it clicks for you</div>`},
{name:"Final Phase Lite",kind:"Free app (from the video)",repo:null,site:"https://www.skool.com/nextphase-5790",from:"In the video from 2:37",t:157,
 what:"A free app that shows every step while the AI edits. The video plays from its files, so nothing re-renders. You circle the thing you want to change and type one line. The AI knows what, where and when.",
 needs:"Claude or another AI. Free through the maker's free Skool group (needs a free Skool account). I could not check the app myself.",
 prompt:"I want to try the free editing app 'Final Phase Lite' from this video: https://www.youtube.com/watch?v=DT1e-Fo5SIU\nThe download is in the maker's free Skool group: https://www.skool.com/nextphase-5790\nTell me what I need before I join, and help me set it up once I have the file.",
 html:`<div class="c"><div class="t3-fr"><b>Big Title</b><svg viewBox="0 0 160 90"><ellipse class="dd" style="--l:260;stroke:#f72585;stroke-width:1.6" cx="80" cy="45" rx="48" ry="18"/></svg><div class="t3-q">make this title smaller</div></div></div>`},
{name:"Editing skills (style folders)",kind:"Idea from the video",repo:null,site:VIDEO3,from:"In the video from 4:59",t:299,
 what:"A skill is a folder of instructions that teaches the AI one editing style: your fonts, captions, where graphics go, how fast the cuts are. Without it the AI guesses differently every time.",
 needs:"Claude Code or similar. The video shares free styles called Canvas (minimal) and Eclipse in the maker's free Skool group.",
 prompt:"Make me an editing style skill for my YouTube videos. Ask me about: fonts and colors, caption style, where graphics go, cut speed, and music. Then save it as a SKILL.md in a folder so you use the same style every time.",
 html:`<div class="c"><div class="t3-sk"><div class="t3-fold">📁</div><div class="tp-chips"><span>Fonts</span><span>Captions</span><span>Cut speed</span></div></div></div><div class="tp-lab">Same style, every video</div>`},
{name:"Ollama",kind:"Free program",repo:null,site:"https://ollama.com/download",from:"In the video from 6:06",t:366,
 what:"Runs AI models on your own computer. No subscription, no weekly limits and nothing leaves your desk. The video uses it to run an open model for editing, but it is slower than Claude.",
 needs:"Windows, Mac or Linux. A good amount of memory. Ask Claude Code to check your memory and pick the model that fits.",
 prompt:"Check how much memory my computer has, then install Ollama (https://ollama.com/download) and set up the best open model that fits. Tell me how to test it and how slow it will be.",
 html:`<div class="c"><div class="t3-term"><div>$ ollama run qwen</div><div>&gt;&gt;&gt; Cut the silences</div><div>Found 14 gaps. Cutting...</div><div>Done. Rendering.</div></div></div><div class="tp-lab">Free AI on your own computer</div>`}
];
