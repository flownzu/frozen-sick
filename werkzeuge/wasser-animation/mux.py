# python mux.py <breite> <hoehe> <ausgabe.webm>   liest wv/chunks.bin
import struct,sys
d=open('wv/chunks.bin','rb').read(); fr=[]; p=0
while p<len(d): k=d[p]; n,=struct.unpack('<I',d[p+1:p+5]); fr.append((k,d[p+5:p+5+n])); p+=5+n
fps=24
def sz(n): return struct.pack('>Q',n|(1<<56))
def el(i,b): return bytes.fromhex(i)+sz(len(b))+b
def u(i,v): return el(i,v.to_bytes(max(1,(v.bit_length()+7)//8),'big'))
def f(i,v): return el(i,struct.pack('>d',v))
def t(i,s): return el(i,s.encode())
head=el('1A45DFA3',u('4286',1)+u('42F7',1)+u('42F2',4)+u('42F3',8)+t('4282','webm')+u('4287',4)+u('4285',2))
info=el('1549A966',u('2AD7B1',1000000)+f('4489',len(fr)*1000/fps)+t('4D80','x')+t('5741','x'))
tr=el('1654AE6B',el('AE',u('D7',1)+u('73C5',1)+u('9C',0)+t('86','V_VP9')+u('83',1)+u('23E383',round(1e9/fps))+el('E0',u('B0',int(sys.argv[1]))+u('BA',int(sys.argv[2])))))
cl=[];cur=None
for i,(k,b) in enumerate(fr):
    ms=round(i*1000/fps)
    if k: cur=[ms,b'']; cl.append(cur)
    cur[1]+=el('A3',b'\x81'+struct.pack('>h',ms-cur[0])+(b'\x80' if k else b'\0')+b)
cb=[el('1F43B675',u('E7',c[0])+c[1]) for c in cl]
def cues(base):
    o=b'';pos=base
    for c,b in zip(cl,cb): o+=el('BB',el('B3',c[0].to_bytes(4,'big'))+el('B7',u('F7',1)+el('F1',pos.to_bytes(4,'big')))); pos+=len(b)
    return el('1C53BB6B',o)
base=len(info)+len(tr)+len(cues(0)); seg=info+tr+cues(base)+b''.join(cb)
open(sys.argv[3],'wb').write(head+el('18538067',seg)); print(len(fr),'Bilder',len(cl),'Cluster',round((len(head)+len(seg))/1e6,2),'MB')
