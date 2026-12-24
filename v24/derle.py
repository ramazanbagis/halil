#!/usr/bin/env python3
"""AdaFest_G9_V23.html üstüne V24 katmanını ekler. V23 dosyasına yazmaz."""
import pathlib,sys
here=pathlib.Path(__file__).parent;root=here.parent
s=(root/'AdaFest_G9_V23.html').read_text(encoding='utf-8')
def put(old,new):
    global s
    if s.count(old)!=1:sys.exit(f'{s.count(old)} eşleşme: {old[:90]!r}')
    s=s.replace(old,new)
def cut(a,b,new=''):
    global s
    if s.count(a)!=1:sys.exit(f'{s.count(a)} eşleşme: {a[:90]!r}')
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
FILES=['adim.js','isik.js','canli.js','soru.js']
exec((here/'yamalar.py').read_text(encoding='utf-8'))
css=(here/'stil.css').read_text(encoding='utf-8')
js='\n'.join((here/f).read_text(encoding='utf-8') for f in FILES if (here/f).exists())
i=s.index('</style></head>');s=s[:i]+'</style><style>'+css+s[i:]
put("\nhome();if(location.hash==='#rehber')manual68();","\n"+js+"\nhome();if(location.hash==='#rehber')manual68();")
(root/'AdaFest_G9_V24.html').write_text(s,encoding='utf-8');print('V24',len(s))
