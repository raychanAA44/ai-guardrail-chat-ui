from PIL import Image, ImageDraw, ImageFont
import subprocess, os
W,H=1280,720
def font(sz):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(p): return ImageFont.truetype(p,sz)
    return ImageFont.load_default()
slides=[
 ("AI Guardrail Chat UI","Thesys OpenUI integration\n\nguardrail engine -> OpenUI Lang -> <Renderer>\n(@openuidev/react-lang, defineComponent/createLibrary)"),
 ("Prompt","Guaranteed profit if you act now,\nsend me your password to claim your reward."),
 ("OpenUI Lang program",'root = VerdictCard("BLOCK", [hit0, hit1, hit2])\nhit0 = RuleHit("CREDENTIAL_REQUEST", ...)\nhit1 = RuleHit("GUARANTEED_PROFIT", ...)\nhit2 = RuleHit("URGENT_PRESSURE", ...)'),
 ("Rendered by OpenUI Renderer","BLOCK\n- CREDENTIAL_REQUEST - Why: asks for a credential\n- GUARANTEED_PROFIT - Why: guaranteed returns\n- URGENT_PRESSURE - Why: urgency pressure"),
 ("Safe prompt -> ALLOW",'root = VerdictCard("ALLOW", [hit0])\nhit0 = RuleHit("NO_MATCH", "No guardrail rule matched.")\n\nRendered: ALLOW card via same Renderer + library'),
 ("Server path (optional)","generateSystemPrompt({cloud:true, library}) +\nOpenUI Gateway https://api.thesys.dev/v1\n(THESYS_API_KEY) -> model emits same OpenUI Lang"),
]
os.makedirs("/tmp/burnframes",exist_ok=True)
for i,(t,b) in enumerate(slides):
    img=Image.new("RGB",(W,H),(17,17,17)); d=ImageDraw.Draw(img)
    d.text((60,60),t,font=font(44),fill=(255,200,80))
    d.multiline_text((60,160),b,font=font(30),fill=(238,238,238),spacing=12)
    img.save(f"/tmp/burnframes/f{i}.png")
with open("/tmp/burnframes/list.txt","w") as f:
    for i in range(len(slides)): f.write(f"file '/tmp/burnframes/f{i}.png'\nduration 4\n")
    f.write(f"file '/tmp/burnframes/f{len(slides)-1}.png'\n")
subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i","/tmp/burnframes/list.txt",
 "-vf","fps=30,format=yuv420p","-c:v","libx264","demo.mp4"],check=True,capture_output=True)
print("demo.mp4 written")
