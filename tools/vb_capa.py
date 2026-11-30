#!/usr/bin/env python3
"""V27.45 · inyecta la capa de estética Vincular Business (vb_capa.js + la configuración vb_cfg.js de esta demo) al final del index.html.
Idempotente. Uso: python3 tools/vb_capa.py index.html"""
import sys,os
H=os.path.dirname(os.path.abspath(__file__))
p=sys.argv[1];s=open(p,encoding='utf8').read()
js=open(os.path.join(H,'vb_cfg.js'),encoding='utf8').read()+'\n'+open(os.path.join(H,'vb_capa.js'),encoding='utf8').read()
a='<script id="vb-capa">'
if a in s:
    i=s.find(a);j=s.find('</script>',i)+9;s=s[:i]+s[j:]
i=s.rfind('</body>');assert i>0
s=s[:i]+a+js+'</script>\n'+s[i:]
open(p,'w',encoding='utf8').write(s);print('vb_capa ok',len(s))
