const FX=276.37;
const products=[
["capcut","CapCut","Pro",19.99,"Monthly US list price"],["canva","Canva","Pro",12,"$144/year ÷ 12 (annual billing)"],["adobe-express","Adobe Express","Premium",9.99,"Monthly US price"],["figma","Figma","Professional · Full seat",16,"Monthly per full seat"],["chatgpt","ChatGPT","Pro",200,"US monthly plan; Plus is a lower tier"],["claude","Claude","Pro",20,"Monthly billing; annual equivalent is lower"],["gemini","Google Gemini","Google AI Pro",19.99,"Monthly US price"],["copilot","Microsoft Copilot","Microsoft 365 Premium",19.99,"Monthly US plan; Copilot access is bundled"],["perplexity","Perplexity AI","Pro",20,"Monthly price; $17/mo annual equivalent"],["deepseek","DeepSeek","Web app",null,"No public fixed consumer Pro subscription price found"],["grok","Grok","X Subscription Premium",30,"Monthly US list price; includes Grok access"],["manus","Manus AI","Pro · starting tier",20,"Starting price; credit tier can vary"],["muse","Muse AI","Check official plans",null,"No verified public Pro price for the intended Muse service"],["higgsfield","Higgsfield AI","Starter",19,"US monthly plan; credit-based"],["veo","Google Veo","Included with Google AI Pro",19.99,"Bundled subscription price; not a separate Veo fee"],["flow","Google Flow","Google AI Pro access",19.99,"Bundled subscription price; availability and credits vary"],["elevenlabs","ElevenLabs","Creator",22,"Monthly billing; $18.33/mo annual equivalent"],["grammarly","Grammarly","Pro",30,"Monthly billing; $12/mo annual equivalent"],["lovable","Lovable","Pro",25,"Monthly price"],["semrush","Semrush","SEO",139,"Monthly US list price; $117.33/mo annual equivalent"],["notion","Notion","Plus",10,"Per seat/month"],["surfshark","Surfshark VPN","Starter",2.09,"Advertised 27-month promotional equivalent; renewal differs"],["nordvpn","NordVPN","Basic",14.99,"Monthly billing; long-term offers cost less"],["tunnelbear","TunnelBear VPN","Unlimited",3.33,"Advertised annual-plan monthly equivalent"],["expressvpn","ExpressVPN","Basic",2.99,"Advertised 28-month promotional equivalent; renewal differs"]
];
const id=new URLSearchParams(location.search).get("product"),p=products.find(x=>x[0]===id),el=document.querySelector("#checkout-product");
if(!p){el.innerHTML='<p>No valid tool was selected. <a href="/">Return to the directory</a>.</p>';}else{const price=p[3]===null?"Check official pricing":"$"+p[3].toFixed(2)+" / month",pkr=p[3]===null?"":" · Rs "+Math.round(p[3]*FX).toLocaleString("en-PK")+" approx";el.innerHTML='<h3>'+p[1]+'</h3><span class="tag">'+p[2]+'</span><div class="checkout-price">'+price+'</div><p class="note">'+p[4]+pkr+'</p><p class="checkout-disclaimer">Displayed amount is the existing informational price guide, not a confirmed ToolsHome selling price or payable invoice.</p>';}
document.querySelector("#year").textContent=new Date().getFullYear();
const orderForm=document.querySelector("#order-form");
orderForm.addEventListener("submit",e=>{
 e.preventDefault();
 if(!p){alert("Please select a valid product first.");return;}
 const name=document.querySelector("#customer-name").value.trim();
 const email=document.querySelector("#customer-email").value.trim();
 const method=document.querySelector('input[name="payment-method"]:checked')?.value||"Please advise";
 const shownPrice=p[3]===null?"Check official pricing":"$"+p[3].toFixed(2)+" / month (informational guide)";
 const message=[
 "Hello ToolsHome, I want to place an order.",
 "Product: "+p[1],
 "Plan: "+p[2],
 "Displayed price guide: "+shownPrice,
 "Name: "+name,
 "Email: "+email,
 "Preferred payment: "+method,
 "Please confirm availability, final selling price, payment instructions and delivery."
 ].join("\\n");
 window.location.href="https://wa.me/923326717381?text="+encodeURIComponent(message);
});
