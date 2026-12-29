import http.server,threading,functools,sys
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=R)
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=R,**k)
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8765),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
B='http://127.0.0.1:8765'
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
AN='Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'
PC='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36'
ok=mal=0
def c(n,v,x=''):
    global ok,mal
    if v: ok+=1
    else: mal+=1; print('🔴',n,x)
with sync_playwright() as p:
    b=p.chromium.launch()
    def ab(ua,path,lang='es-ES',w=390,js=None,foto=None,conf=None,inv=None):
        ctx=b.new_context(user_agent=ua,locale=lang,viewport={'width':w if ua!=PC else 1200,'height':900}); pg=ctx.new_page(); pg.fuera=[]; pg.err=[]
        pg.on('pageerror',lambda e:pg.err.append(str(e)))
        def r(rt):
            u=rt.request.url
            if u.startswith(B): return rt.continue_()
            if rt.request.is_navigation_request(): pg.fuera.append(u); return rt.fulfill(status=200,body='tienda',content_type='text/html')
            if 'web-aviso' in u and conf: return rt.fulfill(status=200,body=conf,content_type='application/json',headers={'access-control-allow-origin':'*'})
            if 'mc_invitacion_ver' in u: return rt.fulfill(status=200,body='{"grupo":"Los de prueba","miembros":3,"estado":"pending","invita":"Cantabron_motero"}',content_type='application/json',headers={'access-control-allow-origin':'*','access-control-allow-headers':'*'})
            return rt.abort()
        path=path if 'tiendas=' in path else path+('&' if '?' in path else '?')+'tiendas=no'
        pg.route('**/*',r); pg.goto(B+path); pg.wait_for_timeout(1100)
        if foto: pg.screenshot(path=foto,full_page=False)
        return pg
    vis=lambda pg,s: pg.locator(s).count()>0 and pg.locator(s).first.is_visible()
    PR='/probar/'
    for q in ('?o=instagram','?de=Cantabron_motero','','?o=lista'):
        j='&' if q else '?'
        pg=ab(IP,PR+q+j+'tiendas=ios'); c('iPhone '+q,pg.fuera==['https://apps.apple.com/app/id6787118042'],pg.fuera)
        pg=ab(AN,PR+q+j+'tiendas=dos'); c('Android dos '+q,'play.google.com/store' in ''.join(pg.fuera),pg.fuera)
        pg=ab(AN,PR+q+j+'tiendas=ios'); c('Android solo-ios se apunta '+q,not pg.fuera and vis(pg,'#form-alta') and not vis(pg,'.pr-movil') and pg.evaluate("document.querySelector('input[name=plat]:checked').value")=='android',pg.fuera)
        pg=ab(IP,PR+q); c('Apagado iPhone '+q,not pg.fuera and vis(pg,'#form-alta') and vis(pg,'.pr-movil') and not vis(pg,'#tiendas'))
        pg=ab(PC,PR+q+j+'tiendas=dos'); c('PC dos '+q,pg.locator('#tiendas a').count()==2 and not vis(pg,'#form-alta') and not pg.fuera)
        pg=ab(PC,PR+q+j+'tiendas=ios'); c('PC ios '+q,pg.locator('#tiendas a').count()==1 and vis(pg,'#form-alta') and not pg.fuera)
    ab(AN,PR+'?de=Cantabron_motero&tiendas=ios',foto='/tmp/t_android.png'); ab(IP,PR+'?l=es&tiendas=ios',foto='/tmp/t_iphone.png')
    pg=ab(IP,PR+'?ir=testflight&t='+'a'*64+'&tiendas=ios'); c('correo TestFlight->tienda','apps.apple' in ''.join(pg.fuera),pg.fuera)
    pg=ab(AN,PR+'?ir=play&tiendas=ios'); c('correo Play sigue en prueba','internaltest' in ''.join(pg.fuera),pg.fuera)
    pg=ab(AN,PR+'?ir=play&tiendas=dos'); c('correo Play->tienda','store/apps' in ''.join(pg.fuera),pg.fuera)
    for l in ('en','ca','fr','pt','it'):
        pg=ab(IP,PR+'?o=instagram&tiendas=ios',lang=l); c('iPhone en '+l,'apps.apple' in ''.join(pg.fuera),pg.fuera)
    pg=ab(IP,PR+'?o=x&tiendas=ios',lang='de-DE'); c('iPhone en alemán','apps.apple' in ''.join(pg.fuera))
    pg=ab(IP,PR+'?de=Pepe&compartir=1&tiendas=ios'); c('compartir','Desc' in pg.inner_text('#vista-compartir') or 'descargan' in pg.inner_text('#vista-compartir')); c('compartir wa','correo' not in pg.get_attribute('#b-wa','href') and not pg.fuera and 'de%3DPepe' in pg.get_attribute('#b-wa','href'))
    VIEJO=['en pruebas','Avísame','casi 185','gairebé 185','almost 185','près de 185','quase 185','quasi 185','Próximamente','Properament','Coming soon','Bientôt sur','Em breve','Presto su']
    # CORREOS-TIENDA-1 (29-dic-2026): las dos tiendas, escritas en el HTML (también sin JavaScript, que es lo que puede leer Google)
    import json,glob,re
    MALO=VIEJO+['Avisa’m','Let me know when','Prévenez-moi','Avisa-me','Avvisami','fase de pruebas','road-testing','tester ','testeur']
    def limpia(h): return re.sub(r'<!--.*?-->|<script(?![^>]*ld\+json).*?</script>','',h,flags=re.S)
    for l in ('','ca/','en/','fr/','pt/','it/'):
        h=limpia(open(os.path.join(R,l+'index.html'),encoding='utf8').read()); q=[v for v in MALO if v in h]; c('html '+l,not q and h.count('class="tienda"')==2,q)
        for ua,n in ((IP,'iPhone'),(AN,'Android'),(PC,'PC')):
            for m in ('dos','no'):
                pg=ab(ua,'/'+l+'?tiendas='+m); t=pg.inner_text('body'); q=[v for v in MALO if v in t]
                c(f'portada {l} {n} {m}',not q and pg.locator('.tiendas a.tienda').count()==2 and pg.locator('a.boton[href$="/probar/?o=web"]').count()==1 and pg.locator('#avisame-form').count()==0 and not pg.err,(q,pg.err))
            for x in pg.locator('script[type="application/ld+json"]').all_text_contents(): json.loads(x)
    for f in ['/motoclubs/','/navegador-gps-moto/','/planificador-rutas-moto/','/salir-en-grupo-en-moto/']+['/'+g[:-10] for g in glob.glob('rutas-en-moto/**/index.html',root_dir=R,recursive=True)]:
        h=limpia(open(R+f+'index.html',encoding='utf8').read()); q=[v for v in MALO if v in h]; c('html seo '+f,not q and '#avisame' not in h,q)
        for ua in (IP,AN,PC):
            pg=ab(ua,f+'?tiendas=dos'); t=pg.inner_text('body'); c('seo '+f,'Descárgala' in t and pg.locator('a[href="/probar/?o=web"]').count()>=1 and not pg.err,pg.err)
    # la página de los botones de los correos
    for ua,n,busca in ((IP,'iPhone',['apps.apple']),(AN,'Android',['play.google']),(PC,'PC',['apps.apple','play.google'])):
        for lg in ('es-ES','ca','gl','en','fr','pt','it','de-DE','nl'):
            pg=ab(ua,'/app/?tiendas=dos',lang=lg,foto=f'/tmp/app_{n}.png' if lg=='es-ES' else None); hs=pg.eval_on_selector_all('#tiendas a','x=>x.map(a=>a.href)')
            c(f'/app/ {n} {lg}',len(hs)==len(busca) and all(b in h for b,h in zip(busca,hs)) and vis(pg,'#abrir')==(n!='PC') and pg.get_attribute('#abrir','href')=='motoclubes://abrir' and not pg.err and not pg.fuera,(hs,pg.err))
    I='/invitacion/?id=00000000-0000-0000-0000-000000000000'
    pg=ab(IP,I+'&tiendas=ios',foto='/tmp/t_inv.png'); c('invitación iPhone','apps.apple' in (pg.get_attribute('.boton2','href') or '') and 'Descárgala' in pg.inner_text('.nota'),pg.err)
    pg=ab(AN,I+'&tiendas=ios'); c('invitación Android','/probar/?de=' in pg.get_attribute('.boton2','href') and 'en pruebas' in pg.inner_text('.nota'))
    pg=ab(IP,I); c('invitación apagada','/probar/?de=' in pg.get_attribute('.boton2','href'))
    A='/aviso/?t='+'a'*64
    for ua,cf,q,esp in ((IP,'{"testflight":"https://testflight.apple.com/x","estado":"ok"}','&tiendas=ios','apps.apple'),(IP,'{"testflight":"https://testflight.apple.com/x"}','','testflight'),(AN,'{"estado":"ok","probar":true}','&tiendas=ios',None),(AN,'{"estado":"ok"}','&tiendas=dos','play.google')):
        for lg in ('es-ES','it'):
            pg=ab(ua,A+q,conf=cf,lang=lg); pg.click('#accion'); pg.wait_for_timeout(300)
            c('aviso '+str(esp)+lg,(esp in pg.get_attribute('#tf-inv','href') and vis(pg,'#tf-inv')) if esp else not vis(pg,'#tf-inv'),pg.err)
    b.close()
print('bien',ok,'mal',mal)
