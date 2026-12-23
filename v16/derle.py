#!/usr/bin/env python3
"""V14 kaynağına görsel katmanı ekler ve tek dosyalık V18 üretir. Kaynak dosyaya yazmaz."""
import pathlib,sys
here=pathlib.Path(__file__).parent;root=here.parent
s=(root/'AdaFest_G9_V14.html').read_text(encoding='utf-8')
def put(old,new):
    global s
    if s.count(old)!=1:sys.exit(f'{s.count(old)} eşleşme: {old[:70]!r}')
    s=s.replace(old,new)
exec((here/'yamalar.py').read_text(encoding='utf-8'))
css=(here/'stil.css').read_text(encoding='utf-8')
js='\n'.join((here/f).read_text(encoding='utf-8') for f in FILES)
put("</style></head>","</style><style>"+css+"</style></head>")
put("\nhome();if(location.hash==='#rehber')manual68();","\n"+js+"\nhome();if(location.hash==='#rehber')manual68();")
(root/'AdaFest_G9_V18.html').write_text(s,encoding='utf-8');print('V18',len(s))
