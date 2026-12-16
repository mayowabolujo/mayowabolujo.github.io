"""Build public HTML using the Python standard library. Run with python editor/build.py."""
from pathlib import Path
from html import escape
import json, re, hashlib
editor = Path(__file__).resolve().parent
root = editor.parent
base = 'https://mayowabolujo.github.io/'
data = json.loads((editor/'content.json').read_text('utf-8'))
profile = {'@type':'Person','@id':base+'#mayowa','name':'Mayowa Bolujo','givenName':'Mayowa',
           'familyName':'Bolujo','alternateName':'Oluwamayowa Bolujo','url':base,
           'image':base+'assets/mayowa-bolujo-professional-portrait.webp',
           'description':data['introduction'],
           'affiliation':{'@type':'CollegeOrUniversity','name':'Seneca Polytechnic'},
           'homeLocation':{'@type':'City','name':'Toronto, Ontario, Canada'},
           'knowsAbout':['C++','Electronics diagnostics','Machine learning','Artificial intelligence'],
           'sameAs':[data['links'][k] for k in ('github','linkedin')]}
schema = {'@context':'https://schema.org','@type':'ProfilePage','url':base,'mainEntity':profile,
          'name':'Mayowa Bolujo | Software Engineering, Machine Learning & Applied AI',
          'isPartOf':{'@type':'WebSite','@id':base+'#site','name':'Mayowa Bolujo','url':base}}
notes = data['notes']
style_version = hashlib.sha256((root/'work/study.css').read_bytes()).hexdigest()[:10]
urls = [base]
rows = []
for number,n in enumerate(notes,1):
    assert re.fullmatch('[a-z0-9-]+',n['slug'])
    path = 'work/'+n['slug']+'/'
    url = base+path
    assert url not in urls
    urls.append(url)
    folder = root/path
    folder.mkdir(exist_ok=True,parents=True)
    title = escape(n['topic'])+' | Mayowa Bolujo'
    label,lead,heading = [escape(n[k]) for k in ('label','lead','title')]
    rows.append(f'<a href="{path}"><small>{number:02} &nbsp; {label}</small><span>{heading}</span><b aria-hidden="true">↗</b></a>')
    figures = ''.join(f'<div><strong>{escape(v)}</strong><span>{escape(k)}</span></div>' for v,k in n['stats'])
    prose = ''.join(f'<section><h2>{escape(h)}</h2><p>{escape(body)}</p></section>' for h,body in n['sections'])
    more = notes[number%len(notes)]
    action = '<a href="../../?demo='+n['demo']+'#work">Try the demonstration ↗</a>' if n.get('demo') else ''
    if n.get('source'):
        action += f'<a href="{escape(n["source"])}">Read the experiment and tests ↗</a>'
    image = escape(n.get('image','assets/share.jpg'))
    alt = escape(n.get('alt','Portrait of Mayowa Bolujo'))
    graphic = f'<figure><a href="../../{image}"><img src="../../{image}" alt="{alt}" width="1200" height="630" style="display:block;width:100%;height:auto" loading="lazy"></a><figcaption>{alt} <a href="../../{image}">Full size ↗</a></figcaption></figure>' if n.get('image') else ''
    article = {'@context':'https://schema.org','@type':'Article','headline':n['title'],
               'mainEntityOfPage':url,'url':url,'description':n['lead'],'inLanguage':'en-CA',
               'author':{'@type':'Person','@id':profile['@id'],'name':profile['name'],'url':base},
               'isPartOf':{'@type':'WebSite','@id':base+'#site','url':base,'name':'Mayowa Bolujo'}}
    if n.get('image'):
        article['image'] = base+n['image']
    (folder/'index.html').write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><meta name="author" content="Mayowa Bolujo"><meta name="description" content="{lead}">
<link rel="canonical" href="{url}"><meta property="og:title" content="{title}"><meta property="og:type" content="article">
<meta property="og:url" content="{url}"><meta property="og:description" content="{lead}"><meta property="og:image" content="{base}{image}">
<meta property="og:image:alt" content="{alt}"><meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{lead}">
<meta name="twitter:image" content="{base}{image}"><meta property="og:site_name" content="Mayowa Bolujo">
<script type="application/ld+json">{json.dumps(article,ensure_ascii=False)}</script>
<link rel="icon" href="../../icon.svg"><link rel="stylesheet" href="../study.css?v={style_version}"></head>
<body><nav><a href="../../"><img src="../../assets/mb.svg" alt="">Mayowa Bolujo</a><a href="../../#work">All work</a></nav>
<main><header><small>{number:02} &nbsp; / &nbsp; {label}</small><h1>{heading}</h1><p>{lead}</p><div class="byline">By <a href="../../" rel="author">Mayowa Bolujo</a></div></header>
<div class="numbers">{figures}</div>{graphic}{prose}<div class="action">{action}</div>
</main><footer><small>Next study</small><a href="../{more['slug']}/">{escape(more['title'])} ↗</a></footer></body></html>''','utf-8')
fields = {**data, **data['links'], 'schema':json.dumps(schema,ensure_ascii=False),
          'notes':'<div class="reading"><h3>Engineering <i>notes</i></h3>'+''.join(rows)+'</div>'}
s = (editor/'home.tmpl').read_text('utf-8')
for k in re.findall('@@(.*?)@@',s):
    v = fields[k]
    s = s.replace('@@'+k+'@@','\n'.join(v) if isinstance(v,list) else v)
assert '@@' not in s
(root/'index.html').write_text(s,'utf-8')
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{u}</loc></url>\n' for u in urls)+'</urlset>\n','utf-8')
