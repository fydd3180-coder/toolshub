const FX=276.37;
const products=[
["capcut","CapCut","Pro",19.99,"Monthly US list price","An all-in-one video editor for social content, captions, effects and AI-powered editing."],
["canva","Canva","Pro",12,"$144/year ÷ 12 (annual billing)","A visual design platform for presentations, social posts, documents, videos and brand kits."],
["adobe-express","Adobe Express","Premium",9.99,"Monthly US price","Create graphics, short videos and branded content with Adobe templates and creative assets."],
["figma","Figma","Professional · Full seat",16,"Monthly per full seat","A collaborative interface design and prototyping workspace for websites, apps and design systems."],
["chatgpt","ChatGPT","Pro",200,"US monthly plan; Plus is a lower tier","An AI assistant for writing, coding, research, analysis, image creation and complex everyday tasks."],
["claude","Claude","Pro",20,"Monthly billing; annual equivalent is lower","An AI assistant for writing, coding, document analysis, research and long-form work."],
["gemini","Google Gemini","Google AI Pro",19.99,"Monthly US price","Google's AI assistant for research, writing, planning and supported Google services."],
["copilot","Microsoft Copilot","Microsoft 365 Premium",19.99,"Monthly US plan; Copilot access is bundled","An AI companion for answering questions, creating content and assisting with Microsoft 365 workflows."],
["perplexity","Perplexity AI","Pro",20,"Monthly price; $17/mo annual equivalent","An AI-powered answer engine that searches the web and presents research with linked sources."],
["deepseek","DeepSeek","Web app",null,"No public fixed consumer Pro subscription price found","An AI assistant for reasoning, coding and general-purpose chat; API usage is priced separately."],
["grok","Grok","X Subscription Premium",30,"Monthly US list price; includes Grok access","An AI assistant from xAI for questions, reasoning, live information and creative tasks."],
["manus","Manus AI","Pro · starting tier",20,"Starting price; credit tier can vary","An autonomous AI agent that can research, plan and carry out multi-step digital tasks."],
["muse","Muse AI","Check official plans",null,"No verified public Pro price for the intended Muse service","An AI-powered video platform; contact us to confirm the exact service and plan."],
["higgsfield","Higgsfield AI","Starter",19,"US monthly plan; credit-based","An AI video and image creation platform with cinematic camera controls and generative workflows."],
["veo","Google Veo","Included with Google AI Pro",19.99,"Bundled subscription price; not a separate Veo fee","Google's generative video model for creating video clips from text and image prompts."],
["flow","Google Flow","Google AI Pro access",19.99,"Bundled subscription price; availability and credits vary","Google's AI filmmaking workspace for building scenes and stories with generative video tools."],
["elevenlabs","ElevenLabs","Creator",22,"Monthly billing; $18.33/mo annual equivalent","Generate natural AI speech, dub content and create sound effects from text."],
["grammarly","Grammarly","Pro",30,"Monthly billing; $12/mo annual equivalent","An AI writing assistant for grammar, clarity, tone and rewrites."],
["lovable","Lovable","Pro",25,"Monthly price","Build full-stack websites and apps by describing what you want in natural language."],
["semrush","Semrush","SEO",139,"Monthly US list price; $117.33/mo annual equivalent","An SEO and digital marketing suite for keyword research, competitor analysis and website audits."],
["notion","Notion","Plus",10,"Per seat/month","An all-in-one workspace for notes, documents, projects, wikis and team knowledge."],
["surfshark","Surfshark VPN","Starter",2.09,"Advertised 27-month promotional equivalent; renewal differs","A VPN service with encrypted browsing, tracker blocking and unlimited simultaneous devices."],
["nordvpn","NordVPN","Basic",14.99,"Monthly billing; long-term offers cost less","A VPN service that encrypts internet traffic and includes threat and phishing protection features."],
["tunnelbear","TunnelBear VPN","Unlimited",3.33,"Advertised annual-plan monthly equivalent","An easy-to-use VPN with secure browsing, server locations and simple privacy controls."],
["expressvpn","ExpressVPN","Basic",2.99,"Advertised 28-month promotional equivalent; renewal differs","A VPN service designed for encrypted connections, private browsing and broad device support."]
];
const id=new URLSearchParams(location.search).get("product"),p=products.find(x=>x[0]===id),el=document.querySelector("#checkout-product"),buy=document.querySelector("#whatsapp-buy");
if(!p){el.innerHTML='<p>No valid tool was selected. <a href="/">Return to the directory</a>.</p>';buy.style.display="none";}
else{
 const price=p[3]===null?"Check official pricing":"$"+p[3].toFixed(2)+" / month";
 const pkr=p[3]===null?"":" · Rs "+Math.round(p[3]*FX).toLocaleString("en-PK")+" approx";
 el.innerHTML='<h3>'+p[1]+'</h3><span class="tag">'+p[2]+'</span><div class="checkout-price">'+price+'</div><p class="note">'+p[4]+pkr+'</p><p>'+p[5]+'</p><p class="checkout-disclaimer">Displayed amount is the existing informational price guide, not a confirmed ToolsHome selling price or payable invoice.</p>';
 const message=["Hello ToolsHome, I want to buy this tool.","Product: "+p[1],"Plan: "+p[2],"Displayed price guide: "+(p[3]===null?"Check official pricing":"$"+p[3].toFixed(2)+" / month"),"Please confirm availability, final selling price, payment instructions and delivery."].join("\n");
 buy.href="https://wa.me/923326717381?text="+encodeURIComponent(message);
 buy.textContent="Buy Now on WhatsApp";
}
document.querySelector("#year").textContent=new Date().getFullYear();