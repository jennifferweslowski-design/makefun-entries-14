import os
from bisect import*
os.makedirs('/output',exist_ok=1)
for n in os.listdir('/input'):
 if'.in'in n:
  d=[*map(int,open('/input/'+n).read().split())];i=1;r=[]
  for _ in[0]*d[0]:
   N=d[i];p=[]
   for x in d[i+1:i+N+1]:
    j=bisect_left(p,x);p[j:j+(j<len(p))]=[x]
   i+=N+1;r+=len(p),
  open('/output/'+n[:-3]+'.out','w').write('\n'.join(map(str,r)))
