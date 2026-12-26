#!/usr/bin/env python3
"""BOLONG TENGAH: semua musik dan bunyi dibuat dengan kode (numpy + scipy), tanpa rekaman.
Efek disatukan ke satu berkas audio/efek.mp3 supaya HP hanya memutar, tidak merakit."""
import numpy as np, subprocess, wave, os, json
from scipy.signal import butter, sosfilt
SR=44100; rng=np.random.default_rng(5); A=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'audio')
T=lambda d:np.arange(int(SR*d))/SR; mid=lambda m:440*2**((m-69)/12)
def f(x,k,a,b=None,o=2): return sosfilt(butter(o,[a,b] if b else a,k,fs=SR,output='sos'),x)
def tut(m,d,v=1): # piano listrik
    t=T(d+.9);w=2*np.pi*mid(m)*t; return v*(np.sin(w+.9*np.exp(-t*5)*np.sin(w*2))*np.exp(-t*1.9)+.12*np.sin(w*4)*np.exp(-t*9))*np.minimum(1,t/.006)*np.minimum(1,(d+.9-t)/.5)
def mar(m,v=1): t=T(.7);w=2*np.pi*mid(m)*t; return v*(np.sin(w)*np.exp(-t*7)+.3*np.sin(w*3.93)*np.exp(-t*22))*np.minimum(1,t/.002)
def bel(m,v=1): t=T(2.2);w=2*np.pi*mid(m)*t; return v*(np.sin(w)*np.exp(-t*2.2)+.35*np.sin(w*2.76)*np.exp(-t*4)+.15*np.sin(w*5.4)*np.exp(-t*8))*np.minimum(1,t/.002)
def bas(m,d,v=1): t=T(d+.08);w=2*np.pi*mid(m)*t; return v*np.tanh(1.5*np.sin(w)+.25*np.sin(2*w))*np.minimum(1,t/.012)*np.minimum(1,(d+.08-t)/.08)
def pad(ms,d,v=1):
    t=T(d+1.2);x=sum(np.sin(2*np.pi*mid(m)*t*(1+q)+rng.uniform(0,6)) for m in ms for q in(-.002,0,.0025)); return v*f(x,'low',1400)*np.minimum(1,t/.8)*np.minimum(1,(d+1.2-t)/1.2)/len(ms)/3
def kik(v=1): t=T(.24); return v*np.sin(2*np.pi*(48*t+5.5*(1-np.exp(-t*30))))*np.exp(-t*13)
def snr(v=1): t=T(.2); return v*(f(rng.standard_normal(len(t)),'band',900,5200)*np.exp(-t*24)*.7+np.sin(2*np.pi*190*t)*np.exp(-t*28)*.4)
def hat(v=1): t=T(.06); return v*f(rng.standard_normal(len(t)),'high',7500)*np.exp(-t*75)
def lagu(nama,bpm,bar,isi,vol=.62):
    b=60/bpm;n=int(SR*b*4*bar);L=np.zeros(n);R=np.zeros(n)
    def p(at,x,v=1,pan=0):
        i=(np.arange(len(x))+int(at*b*SR))%n; np.add.at(L,i,x*v*(1-max(0,pan)*.7)); np.add.at(R,i,x*v*(1+min(0,pan)*.7))
    isi(p,b); k=max(abs(L).max(),abs(R).max()); y=np.stack([np.tanh(L/k*1.3),np.tanh(R/k*1.3)],1); y*=vol/np.sqrt((y**2).mean())*.17; y=np.clip(y,-.97,.97)
    e=int(SR*.15); y=np.concatenate([y[-e:],y,y[:e]]); tulis('/tmp/m.wav',y,2)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/m.wav','-ac','2','-b:a','96k',f'{A}/m-{nama}.mp3'],check=True); PETA[nama]=round(n/SR,5)
def tulis(p,y,c,sr=SR):
    w=wave.open(p,'wb');w.setnchannels(c);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes());w.close()
PETA={}
uke=lambda m,v=1:(lambda t:v*(np.sin(2*np.pi*mid(m)*t+.5*np.sin(2*np.pi*mid(m)*2*t)*np.exp(-t*12))*np.exp(-t*6)+.22*np.sin(2*np.pi*mid(m)*3*t)*np.exp(-t*13))*np.minimum(1,t/.003))(T(.8))
def petik(p,q,ch,v=.2,pan=.25):
    for j,m in enumerate(ch): p(q+j*.018,uke(m),v,pan)
def beranda(p,b): # ceria, bossa ringan
    C=[(48,[64,67,71,76]),(45,[64,67,72,76]),(50,[65,69,72,77]),(43,[65,67,71,74])]
    M=[(0,79),(.75,76),(1.5,79),(2.5,84),(4,83),(4.75,79),(5.5,76),(6.5,72),(8,77),(8.75,81),(9.5,84),(10.5,86),(12,83),(12.75,81),(13.5,79),(14.5,74)]
    for r in(0,16):
        for i,(ba,ch) in enumerate(C):
            q=r+i*4; p(q,bas(ba-12 if ba>44 else ba,.8),.55); p(q+1.5,bas(ba-5 if ba>44 else ba+7,.3),.4); p(q+2,bas(ba-12 if ba>44 else ba,.7),.45); p(q+3.5,bas(ba-5 if ba>44 else ba+7,.3),.35)
            for k in(0,.75,1.5,2.5,3.25): petik(p,q+k,ch)
            for k in(0,2):p(q+k,kik(),.55)
            for k in(1,3):p(q+k+.01,snr(),.2,-.2)
            for k in np.arange(0,4,.5):p(q+k,hat(),.13 if k%1 else .08,-.4)
        for t,m in M:p(r+t,mar(m),.5,-.15)
        if r:[p(r+t+.375,bel(m+12),.07,.5) for t,m in M[::2]]
def subuh(p,b): # dapur pagi, pelan dan hangat
    C=[(41,[65,69,72,76]),(43,[65,67,71,74]),(40,[64,67,71,74]),(45,[64,67,72,76])]
    for r in(0,16):
        for i,(ba,ch) in enumerate(C):
            q=r+i*4; p(q,bas(ba,1.7),.42); p(q+2.5,bas(ba,.8),.3); p(q,pad([m-12 for m in ch[:3]],b*4),.5)
            for j,k in enumerate((0,.5,1,1.5,2,2.5,3,3.5)): p(q+k,uke(ch[(j*3)%4]),.24,(-.35,.35)[j%2])
            for k in(1,3):p(q+k,hat(),.1,.4)
            p(q,kik(),.32)
    for t,m in[(1,77),(2,76),(3,72),(6,74),(7,71),(9,76),(10,79),(11,76),(14,72),(17,81),(18,79),(19,77),(21,79),(22.5,74),(25,76),(26,79),(27,83),(29,81),(30.5,79)]:p(t,mar(m),.32,-.2)
def pasar(p,b): # jualan: lincah
    C=[(43,[62,67,71]),(48,[64,67,72]),(45,[64,69,72]),(50,[62,66,69])]
    M=[(0,74),(.5,79),(1,83),(1.5,81),(2,79),(3,74),(4,76),(4.5,79),(5,84),(5.5,83),(6,79),(8,81),(8.5,84),(9,88),(9.5,86),(10,84),(11,81),(12,78),(12.5,81),(13,86),(13.5,84),(14,81),(15,78)]
    for r in(0,16):
        for i,(ba,ch) in enumerate(C):
            q=r+i*4
            for k in range(4): p(q+k,bas(ba-(12 if ba>47 else 0)+(7 if k%2 else 0),.32),.5); petik(p,q+k+.5,ch,.24)
            for k in(0,2,2.5):p(q+k,kik(),.6)
            for k in(1,3):p(q+k,snr(),.34)
            for k in np.arange(0,4,.5):p(q+k,hat(),.16 if k%1 else .1,-.4)
        for t,m in M:p(r+t,mar(m+(0 if r==0 or t%4 else 0)),.46,-.1)
        if r:[p(r+t,bel(m),.09,.45) for t,m in M[::3]]
def malam(p,b):
    for r in(0,16):
        for i,ch in enumerate([[45,60,64,67],[41,60,65,69],[48,59,64,67],[43,59,62,69]]):
            q=r+i*4;p(q,pad(ch[1:],b*4),.85);p(q,bas(ch[0],2.4),.3)
            for j,k in enumerate((0,.75,1.5,2.25,3)):p(q+k,uke(ch[1+j%3]+(12 if j==3 else 0)),.2,(-.4,.4)[j%2])
    for t,m in[(2,76),(3,72),(6.5,69),(10,79),(11,76),(14.5,74),(18,81),(19,79),(22,76),(26,72),(27.5,74),(30,71)]:p(t,bel(m),.12,.35)
def tegang(p,b):
    for r in range(0,32,4):
        ba=[45,45,41,40][r//4%4]
        for k in np.arange(0,4,.5):p(r+k,bas(ba,.2),.42 if k%2==0 else .26);p(r+k+.25,hat(),.1)
        p(r,pad([ba+12,ba+15 if ba!=41 else ba+16,ba+19],b*4),.55)
        for k in(0,1,2,3):p(r+k,kik(),.6)
        for k in(1,3):p(r+k,snr(),.25)
        for j,k in enumerate((0,.75,1.5,2.5,3.25)):p(r+k,mar([ba+24,ba+27 if ba!=41 else ba+28,ba+31,ba+36,ba+31][j]),.36,(-.4,.4)[j%2])
def dunia(p,b): # luas, sedikit rindu
    C=[(50,[66,69,73]),(47,[66,69,74]),(43,[67,71,74]),(45,[64,69,73])]
    for r in(0,16):
        for i,(ba,ch) in enumerate(C):
            q=r+i*4; p(q,pad(ch,b*4),.55); p(q,bas(ba-12 if ba>47 else ba,1.5),.42); p(q+2.5,bas(ba-12 if ba>47 else ba,.7),.32)
            for k in(0,.75,1.5,2.5,3.25): petik(p,q+k,ch,.18)
            for k in(0,2):p(q+k,kik(),.5)
            for k in(1,3):p(q+k,snr(),.2)
            for k in np.arange(0,4,.5):p(q+k,hat(),.12,-.4)
    for t,m in[(0,78),(1.5,81),(2,85),(3,83),(4,81),(5.5,78),(6,76),(8,79),(9.5,83),(10,86),(11,85),(12,81),(14,78),(16,81),(17.5,85),(18,88),(19,86),(20,85),(21.5,81),(24,83),(25,86),(26,90),(27,88),(28,85),(30,81)]:p(t,bel(m),.2,-.1);p(t,mar(m),.34,.1)
FX={}
def fx(nama,x,v=.8):
    x=f(x,'low',12000); x=x/(abs(x).max()+1e-9)*v; n=len(x);k=min(500,n//4);x[-k:]*=np.linspace(1,0,k); x[:40]*=np.linspace(0,1,40); FX[nama]=x
def gab(d,*l):
    o=np.zeros(int(SR*d))
    for at,x,v in l:
        i=int(at*SR);n=min(len(x),len(o)-i);o[i:i+n]+=x[:n]*v
    return o
bis=lambda d,a,c:f(rng.standard_normal(int(SR*d)),'band',a,c)
def bunyi():
    t=T(.09);fx('klik',np.sin(2*np.pi*(560*t+900*t*t))*np.exp(-t*55),.42); fx('pilih',gab(.4,(0,mar(76),1),(.06,mar(81),1)),.5); fx('batal',gab(.35,(0,mar(71),1),(.06,mar(66),1)),.42)
    fx('naik',gab(.55,(0,mar(72),1),(.07,mar(76),1),(.14,mar(79),1)),.48); fx('turun',gab(.5,(0,mar(67),1),(.1,mar(63),1)),.4); fx('koin',gab(.5,(0,bel(88)[:int(SR*.45)],.8),(.06,bel(93)[:int(SR*.4)],1)),.34)
    fx('sukses',gab(2.6,*[(i*.11,bel(m),1) for i,m in enumerate((72,76,79,84,88))],*[(.55,tut(m,1.2),.6) for m in(60,64,67,72)]),.62); fx('gagal',gab(1.6,(0,tut(67,.5),1),(.22,tut(63,.5),1),(.44,tut(60,.9),1)),.48)
    # dapur: cemplung, desis minyak (bisa diputar berulang), balik, angkat, tabur, siram, gosong
    n=int(SR*.55);e=np.exp(-np.arange(n)/SR*7); fx('cemplung',bis(.55,900,6500)*e+.7*np.sin(2*np.pi*(150*np.arange(n)/SR+18*np.exp(-np.arange(n)/SR*20)))*np.exp(-np.arange(n)/SR*22),.5)
    d=2.4;x=bis(d,2200,9000)*.28; N=len(x)
    for i in range(260):
        k=int(rng.uniform(0,N-900));w=np.exp(-np.arange(900)/rng.uniform(40,160));x[k:k+900]+=f(rng.standard_normal(900),'band',1800,8000)*w*rng.uniform(.2,.9)
    h=int(SR*.25);x[:h]=x[:h]*np.linspace(0,1,h)+x[-h:]*np.linspace(1,0,h);x=x[:-h];y=x/(abs(x).max())*.34;FX['desis']=np.tanh(y*1.6)/1.6
    n=int(SR*.3);z=np.arange(n)/SR; fx('balik',f(rng.standard_normal(n),'band',700,4200)*np.hanning(n)*.8+np.sin(2*np.pi*(260*z+700*z*z))*np.exp(-z*12)*.7,.45); fx('angkat',gab(.6,(0,bis(.35,1200,6000)*np.hanning(int(SR*.35)),.5),(.1,mar(79),.7),(.18,mar(84),.8)),.48)
    fx('tabur',gab(.34,*[(rng.uniform(0,.26),f(rng.standard_normal(700),'high',5200)*np.exp(-np.arange(700)/90),rng.uniform(.3,1)) for _ in range(22)]),.3)
    n=int(SR*.7);z=np.arange(n)/SR; fx('siram',f(rng.standard_normal(n),'band',250,1300)*np.hanning(n)*.7+np.sin(2*np.pi*(190*z+120*z*z))*np.hanning(n)*.45,.42)
    n=int(SR*.8);z=np.arange(n)/SR; fx('gosong',bis(.8,1500,7000)*np.exp(-z*3.4)*.7+.5*np.sin(2*np.pi*(220*z-70*z*z))*np.exp(-z*5),.5)
    fx('sempurna',gab(1.3,(0,bel(84),.9),(.08,bel(88),.9),(.16,bel(91),1),(.24,bel(96),.8)),.5)
    # orang dan hari
    fx('lonceng',gab(1.2,(0,bel(91)[:int(SR*1.1)],1),(.16,bel(87)[:int(SR*1.0)],.9)),.36)
    def ayam():
        o=np.zeros(int(SR*1.2)); s=0
        for dur,f0,f1 in((.13,620,820),(.12,800,780),(.62,760,980)):
            k=int(SR*dur);q=np.linspace(0,1,k);fr=f0+(f1-f0)*np.sin(q*np.pi*.62)+18*np.sin(q*40);ph=2*np.pi*np.cumsum(fr)/SR;w=(np.sin(ph)+.55*np.sin(2*ph)+.4*np.sin(3*ph)+.2*np.sin(4*ph))*np.minimum(1,q*14)*np.minimum(1,(1-q)*6);o[s:s+k]+=w;s+=k+int(SR*.03)
        return f(o,'band',500,3800)
    fx('ayam',ayam(),.3); fx('langkah',gab(.12,(0,bis(.1,200,1100)*np.exp(-np.arange(int(SR*.1))/SR*50),1)),.25)
    fx('kabar',gab(.5,(0,mar(79),.8),(.1,mar(84),1),(.2,mar(79),.6)),.42); fx('rahasia',gab(2.4,*[(i*.09,bel(m),.9) for i,m in enumerate((79,83,86,91,95,98))],(.6,pad([67,71,74],1.0),1.5)),.55)
    fx('stempel',gab(.36,(0,np.sin(2*np.pi*(70*T(.3)+9*(1-np.exp(-T(.3)*40))))*np.exp(-T(.3)*20),1.2),(0,f(rng.standard_normal(4000),'band',500,3500)*np.exp(-np.arange(4000)/500),.9)),.7)
    d=lambda:np.sin(2*np.pi*52*T(.2))*np.exp(-T(.2)*18);fx('jantung',gab(.8,(0,d(),1),(.22,d(),.7)),.6); fx('jam',gab(.12,(0,hat(),1),(0,mar(96)[:int(SR*.1)],.2)),.22)
    n=int(SR*3);x=f(rng.standard_normal(n),'band',500,5200);h=int(SR*.4);x[:h]=x[:h]*np.linspace(0,1,h)+x[-h:]*np.linspace(1,0,h);x=x[:-h];FX['hujan']=x/abs(x).max()*.2
if __name__=='__main__':
    os.makedirs(A,exist_ok=True);bunyi()
    lagu('beranda',108,8,beranda);lagu('subuh',86,8,subuh);lagu('pasar',118,8,pasar);lagu('malam',68,8,malam,.52);lagu('tegang',104,8,tegang,.55);lagu('dunia',92,8,dunia)
    o=[];pt={};at=.12;o.append(np.zeros(int(SR*.12)))
    for k,x in FX.items(): pt[k]=[round(at,4),round(len(x)/SR,4)];o.append(x);o.append(np.zeros(int(SR*.12)));at+=len(x)/SR+int(SR*.12)/SR
    y=np.concatenate(o);print('puncak efek',abs(y).max());tulis('/tmp/efek.wav',y,1);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/efek.wav','-ac','1','-b:a','112k',f'{A}/efek.mp3'],check=True)
    open(os.path.join(os.path.dirname(A),'js','suara-peta.js'),'w').write('// lama putaran musik dan letak efek (detik), dibuat tools/buat_suara.py\nexport const LAMA = '+json.dumps(PETA)+';\nexport const EFEK = '+json.dumps(pt)+';\n'); print(PETA)
