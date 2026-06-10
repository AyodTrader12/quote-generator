import { useRef, useState } from "react"

const Api_URL = "https://dummyjson.com/quotes"

interface iQuote {
  id:string,
  quote:string,
  author:string,
  tags:string[],
  authorSlug:string,
  dateAdded:string,

}



async function fetchRandomQuote(tag?:string):Promise<iQuote> {
  const url = tag
 ? `${Api_URL}/random?tags=${encodeURIComponent(tag)}`
 : `${Api_URL}/random`
 const res = await fetch(url)
  if (!res.ok) {
    throw new Error("Failed to fetch quote")
  }
  return res.json() 
}

async function fetchTags():Promise<string[]>{
    const res = await fetch(`${Api_URL}/tags?sortBy=quoteCount&order=desc&limit=12`);
  if (!res.ok) return [];
  const data = await res.json();
  return (data as { name: string }[]).map((t) => t.name).slice(0, 12);
}

function renderShareCard(
  canvas: HTMLCanvasElement,
  quote: iQuote
): void {
  const W = 900, H = 500;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
 
  // Background
  ctx.fillStyle = "#0c0a09";
  ctx.fillRect(0, 0, W, H);
 
  // Subtle grid pattern
  ctx.strokeStyle = "rgba(255,255,255,0.03)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
 
  // Gold accent bar
  const grad = ctx.createLinearGradient(0, 0, W * 0.6, 0);
  grad.addColorStop(0, "#c9a84c");
  grad.addColorStop(1, "transparent");
  ctx.fillStyle = grad;
  ctx.fillRect(60, 60, W * 0.55, 2);
 
  // Big quote mark
  ctx.fillStyle = "rgba(201,168,76,0.12)";
  ctx.font = "bold 180px Georgia, serif";
  ctx.fillText("\u201C", 44, 210);
 
  // Quote text — word wrap
  ctx.fillStyle = "#f0ead8";
  ctx.font = "italic 28px Georgia, serif";
  const words = quote.quote.split(" ");
  let line = "", lines: string[] = [], maxW = W - 140;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  const lineH = 42, startY = lines.length <= 3 ? 200 : 185;
  lines.forEach((l, i) => ctx.fillText(l, 70, startY + i * lineH));
 
  // Divider
  const afterText = startY + lines.length * lineH + 24;
  ctx.fillStyle = "#c9a84c";
  ctx.fillRect(70, afterText, 36, 2);
 
  // Author + year
  const year = quote.dateAdded ? new Date(quote.dateAdded).getFullYear() : "";
  ctx.fillStyle = "#c9a84c";
  ctx.font = "500 17px 'Helvetica Neue', sans-serif";
  ctx.fillText(`— ${quote.author}${year ? `  ·  ${year}` : ""}`, 70, afterText + 32);
 
  // Tags
  if (quote.tags.length) {
    ctx.fillStyle = "rgba(201,168,76,0.45)";
    ctx.font = "12px 'Helvetica Neue', sans-serif";
    ctx.fillText(quote.tags.slice(0, 3).join("  ·  ").toUpperCase(), 70, afterText + 58);
  }
 
  // Bottom brand
  ctx.fillStyle = "rgba(201,168,76,0.35)";
  ctx.font = "italic 14px Georgia, serif";
  ctx.fillText("Quotidian", W - 110, H - 28);
}
 

function Toast({ message, show }: { message: string; show: boolean }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full text-sm font-medium
        bg-amber-400 text-stone-950 shadow-lg transition-all duration-300 pointer-events-none z-50
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
    >
      {message}
    </div>
  );
}

const App = () => {
const [quotes,setQuotes] = useState<iQuote|null>(null)
const [loading,setLoading] = useState(false)
const [error,setError] = useState('')
const [tags,setTags] = useState<string[]>([])
const [activeTag,setActiveTag] = useState<string>("")
const [animKey,setAnimKey] = useState(0)
const [toast,setToast] = useState({show:false,message:""})
const canvasRef = useRef<HTMLCanvasElement>(null)

const showToast = (message:string) => {
  setToast({show:true, message})
  setTimeout(() => setToast({show:false, message:""}), 2200)
}

const loadQuote = async(tag?:string) => {
  setLoading(true)
  setError("")
  try{
   const q = await fetchRandomQuote(tag)
   setQuotes(q)
   setAnimKey((k) => k + 1)
  }catch{
    setError("Failed to load quote. Try again.")
  }finally{
    setLoading(false)
  }
[]}


  return (
    <div>
      <div className= "bg-black w-full h-screen">
        <h1 className="text-white text-4xl font-bold uppercase p-4">quote generator</h1>
      </div>
    </div>
  ) 
}

export default App


