# python render.py <seite.html> "m=still" | "m=vid&b=5000000"   -> wv/still*.png bzw. wv/chunks.bin
import http.server,threading,subprocess,sys,os,tempfile,shutil,time
from urllib.parse import urlparse,parse_qs
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'wv')); done=threading.Event()
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_POST(self):
        b=self.rfile.read(int(self.headers.get('Content-Length',0))); u=urlparse(self.path)
        if u.path=='/f': open(os.path.basename(parse_qs(u.query)['n'][0]),'wb').write(b)
        self.send_response(200); self.send_header('Content-Length','0'); self.end_headers()
        if u.path=='/done': done.set()
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),S); threading.Thread(target=sv.serve_forever,daemon=True).start()
if os.path.exists('err.txt'): os.remove('err.txt')
t=time.time(); prof=tempfile.mkdtemp()
p=subprocess.Popen([r'C:\Program Files\Google\Chrome\Application\chrome.exe','--headless=new','--user-data-dir='+prof,'--no-first-run','--use-angle=d3d11','--ignore-gpu-blocklist',f'http://127.0.0.1:{sv.server_port}/{sys.argv[1]}?{sys.argv[2]}'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
ok=done.wait(100); p.terminate(); p.wait(); time.sleep(1); shutil.rmtree(prof,ignore_errors=True)
print('fertig' if ok else 'ZEIT ABGELAUFEN',round(time.time()-t,1),'s',open('err.txt').read() if os.path.exists('err.txt') else '')
