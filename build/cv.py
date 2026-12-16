"""Run from the repository root with Python and reportlab."""
import json
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
d=json.loads(Path("app/data/profile.json").read_text(encoding="utf8"))
pdf=Canvas("public"+d["pdf"],pagesize=A4)
pdf.setAuthor(d["name"])
pdf.setTitle(d["name"]+" | "+d["role"])
ink="#172E35"
green="#12675B"
def write(text,size=10.5,bold=False,color=ink,gap=5,url=None):
    global y
    font="Helvetica-Bold" if bold else "Helvetica"
    pdf.setFont(font,size)
    pdf.setFillColor(HexColor(color))
    for line in simpleSplit(text,font,size,503):
        pdf.drawString(46,y,line)
        if url: pdf.linkURL(url,(46,y-3,46+pdf.stringWidth(line,font,size),y+size))
        y-=size*1.32
    y-=gap
def heading(label):
    global y
    y-=11
    write(label,15,True,green,9)
def end(n):
    print(n,y)
    assert y>34
    pdf.setStrokeColor(HexColor("#BAD5CD"))
    pdf.line(46,40,549,40)
    pdf.setFont("Helvetica",9)
    pdf.drawString(46,24,"Leonardo Gabriel   /   leogabriel.shop")
    pdf.linkURL(d["site"],(46,20,230,36))
    pdf.drawRightString(549,24,str(n)+" / 2")
    pdf.showPage()
y=778
write(d["name"],28,True)
write(d["role"]+"   |   APIs e Inteligência Artificial",15,True,green)
write(d["city"]+"   |   Disponível para trabalho remoto")
write("Portfólio: "+d["github"],11,True,green,url=d["github"])
write(d["email"],url="mailto:"+d["email"])
write("WhatsApp: "+d["phone"],url=d["whatsapp"])
write(d["linkedin"],url=d["linkedin"])
heading("Perfil profissional")
write("Atuo há cerca de dez anos em tecnologia, com experiência em sistemas governamentais e empresariais. "+d["intro"]+" Na Norte Sul Sementes, acompanho o ciclo completo das aplicações, da conversa com os usuários ao suporte em produção.")
heading("Experiência profissional")
for i,(company,role,date,body) in enumerate(d["jobs"]):
    if i==4:
        end(1)
        y=785
        heading("Experiência profissional (continuação)")
    write(role,12,True,gap=2)
    write(company+"   |   "+date,10.5,True,green,4)
    write(body,gap=11)
heading("Projetos selecionados")
for project in [d["projects"][i] for i in (0,3,4)]:
    write(project["title"]+"   /   GitHub",11,True,green,2,d["github"]+"/"+project["repo"])
    write(project["solution"],gap=6)
heading("Competências técnicas")
write("React, TypeScript, Node.js, Express, Fastify, Ruby on Rails, PHP, PostgreSQL, MySQL, SQLite, APIs REST, Webhooks, Socket.IO, OpenAI API, agentes de IA, Git, Linux, Docker, Nginx e AWS.")
heading("Formação acadêmica")
for a,b,c in d["education"]:
    write(a+" | "+c,10.5,True,gap=1)
    write(b)
heading("Cursos e certificações")
for c in d["courses"]: write(c,10,gap=1)
y-=10
write("Idiomas: "+"   |   ".join(d["languages"]),10.5,True,green)
end(2)
pdf.save()
