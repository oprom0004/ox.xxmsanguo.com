import "./globals.css";
import type { Metadata } from "next";
import { ConfigProvider } from "@/context/ConfigContext";
import { GatewayProvider } from "@/features/DownloadGateway/GatewayContext";

export const metadata: Metadata = {
  title: {
    default: "欧易|ox.xxmsanguo.com",
    template: "欧易|%s",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        <meta name="google-site-verification" content="Sl29nK1-76xtSk4sf64fD9mtI2k_M4qHL-LLxMCp3Wo" />
        <meta name="yandex-verification" content="9d5ea9d5a60baaac" />
      </head>
      <body className="bg-[#0b0e11] text-zinc-300 antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
  if(window.__dgEs5Bound)return;window.__dgEs5Bound=1;
  var ENDPOINTS=['/return.json','https://ooo.clickwar.app/return.json','https://app.okooyi.com/return.json','https://ouyi26.download/return.json'];
  var cachedCfg=null,intlOpen=false;
  var isHant=(document.documentElement.lang||'').toLowerCase().indexOf('hant')!==-1||location.pathname.indexOf('/hant')===0;
  function getJson(url,ms,cb){
    var done=false,x=new XMLHttpRequest();
    var t=setTimeout(function(){if(!done){done=true;try{x.abort();}catch(e){}cb(new Error('timeout'));}},ms);
    x.onreadystatechange=function(){
      if(x.readyState!==4||done)return;
      done=true;clearTimeout(t);
      if(x.status>=200&&x.status<300){
        try{
          var raw=JSON.parse(x.responseText);
          var cfg=(location.hostname.indexOf('oyweb')!==-1&&raw.oyweb)?raw.oyweb:raw;
          if(cfg&&cfg.web&&cfg.web.china&&cfg.android&&cfg.android.china){cb(null,cfg);return;}
        }catch(e){}
      }
      cb(new Error('bad'));
    };
    try{x.open('GET',url,true);x.setRequestHeader('Accept','application/json');x.send();}catch(e){if(!done){done=true;clearTimeout(t);cb(e);}}
  }
  function loadCfg(cb){
    if(cachedCfg){cb(null,cachedCfg);return;}
    getJson(ENDPOINTS[0],3500,function(err,cfg){
      if(!err&&cfg){cachedCfg=cfg;cb(null,cfg);return;}
      var i=1,finished=false;
      function next(){
        if(finished)return;
        if(i>=ENDPOINTS.length){finished=true;cb(new Error('all_failed'));return;}
        var u=ENDPOINTS[i++];
        getJson(u,4500,function(e2,c2){
          if(!e2&&c2&&!finished){finished=true;cachedCfg=c2;cb(null,c2);}else{next();}
        });
      }
      next();
    });
  }
  function closeOverlay(){
    var ov=document.getElementById('dg-es5-ov');
    if(ov)ov.style.display='none';
    document.body.style.overflow='';
  }
  function ensureOverlay(){
    var ov=document.getElementById('dg-es5-ov');
    if(ov)return ov;
    ov=document.createElement('div');
    ov.id='dg-es5-ov';
    ov.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:rgba(15,23,42,0.75);display:none;align-items:center;justify-content:center;padding:16px;';
    ov.innerHTML='<div id="dg-es5-box" style="background:#1a1a1a;color:#fff;border:1px solid rgba(255,255,255,0.14);border-radius:12px;width:100%;max-width:460px;max-height:90vh;overflow-y:auto;padding:18px 18px 16px;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,sans-serif;">'
      +'<div style="text-align:center;font-size:18px;font-weight:700;margin-bottom:14px;">'+(isHant?'檢視訪問入口':'查看访问入口')+'</div>'
      +'<div id="dg-es5-body"></div>'
      +'<button type="button" id="dg-es5-close" style="margin-top:12px;width:100%;padding:10px;border-radius:8px;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);color:#e2e8f0;font-size:14px;cursor:pointer;">'+(isHant?'關閉視窗':'关闭窗口')+'</button>'
      +'</div>';
    document.body.appendChild(ov);
    ov.onclick=function(e){if(e.target===ov)closeOverlay();};
    document.getElementById('dg-es5-close').onclick=closeOverlay;
    return ov;
  }
  function rowBtn(label,sub,url,mode,rec){
    var href=String(url||'').replace(/"/g,'&quot;');
    var tgt=mode==='download'?'':' target="_blank" rel="noopener noreferrer"';
    var bg=rec?'background:rgba(249,115,22,0.2);border:1px solid rgba(249,115,22,0.5);':'background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);';
    return '<a href="'+href+'"'+tgt+' style="width:100%;box-sizing:border-box;text-decoration:none;display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:9px;color:#fff;font-size:14px;font-weight:600;margin-bottom:8px;cursor:pointer;text-align:left;'+bg+'">'
      +'<span>'+label+(rec?' 🔥':'')+'</span><span style="font-size:12px;color:rgba(255,255,255,0.68);font-weight:400;">'+sub+'</span></a>';
  }
  function renderBody(cfg){
    var b=document.getElementById('dg-es5-body');if(!b)return;
    var wCn=cfg.web.china,aCn=cfg.android.china,wGl=cfg.web.global||wCn,aGl=cfg.android.global||aCn;
    b.innerHTML='<div style="color:#f59e0b;font-size:13px;font-weight:700;margin-bottom:8px;">'+(isHant?'【推薦】 推薦使用':'【推荐】 推荐使用')+'</div>'
      +rowBtn(isHant?'檢視訪問入口':'查看访问入口',isHant?'推薦路線':'推荐线路',wCn,'link',true)
      +rowBtn(isHant?'安卓下載':'安卓下载',isHant?'APK 安裝包':'APK 安装包',aCn,'download',true)
      +rowBtn(isHant?'蘋果下載':'苹果下载',isHant?'需先註冊或登入':'需先注册或登录',wCn,'link',false)
      +'<div id="dg-es5-intl-tog" style="display:flex;justify-content:space-between;align-items:center;color:#3b82f6;font-size:13px;font-weight:700;margin:10px 0 8px;cursor:pointer;"><span>'+(isHant?'【國際】 國際版':'【国际】 国际版 (需国际网络)')+'</span><span>▼</span></div>'
      +'<div id="dg-es5-intl-box" style="display:'+(intlOpen?'block':'none')+';">'
      +rowBtn(isHant?'檢視訪問入口':'查看访问入口',isHant?'國際版':'国际版 / 备用',wGl,'link',false)
      +rowBtn(isHant?'安卓下載':'安卓下载',isHant?'全球通用':'全球通用',aGl,'download',false)
      +rowBtn(isHant?'蘋果下載':'苹果下载',isHant?'需先註冊或登入':'需先注册或登录',wGl,'link',false)
      +'</div>';
    var tog=document.getElementById('dg-es5-intl-tog');
    if(tog)tog.onclick=function(){intlOpen=!intlOpen;document.getElementById('dg-es5-intl-box').style.display=intlOpen?'block':'none';};
  }
  function openEs5(){
    var ov=ensureOverlay();
    ov.style.display='flex';
    document.body.style.overflow='hidden';
    var b=document.getElementById('dg-es5-body');
    if(cachedCfg){renderBody(cachedCfg);return;}
    if(b)b.innerHTML='<div style="padding:28px 10px;text-align:center;color:#94a3b8;font-size:14px;">'+(isHant?'正在載入推薦路線…':'正在加载推荐线路…')+'</div>';
    loadCfg(function(err,cfg){
      if(!err&&cfg){renderBody(cfg);return;}
      if(b){
        b.innerHTML='<div style="padding:22px 10px;text-align:center;color:#94a3b8;font-size:14px;">'+(isHant?'推薦路線暫時無法載入':'推荐线路暂时无法加载')+'<br><button type="button" id="dg-es5-retry" style="margin-top:12px;padding:8px 16px;border-radius:8px;border:1px solid #f59e0b;background:rgba(245,158,11,0.15);color:#fbbf24;cursor:pointer;">'+(isHant?'重試':'重试')+'</button></div>';
        var r=document.getElementById('dg-es5-retry');
        if(r)r.onclick=function(){cachedCfg=null;openEs5();};
      }
    });
  }
  function findCta(t){
    while(t&&t!==document){
      if(t.nodeType===1&&(t.tagName==='A'||t.tagName==='BUTTON')){
        var v=t.getAttribute('data-cta');
        if(v==='false')return null;
        if(v==='true')return t;
      }
      t=t.parentNode;
    }
    return null;
  }
  document.addEventListener('click',function(e){
    var cta=findCta(e.target);
    if(!cta)return;
    e.preventDefault();
    if(e.stopImmediatePropagation)e.stopImmediatePropagation();
    if(e.stopPropagation)e.stopPropagation();
    openEs5();
  },true);
  loadCfg(function(){});
})();`
          }}
        />
        <ConfigProvider>
          <GatewayProvider>
            {children}
          </GatewayProvider>
        </ConfigProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){function l(){var s=document.createElement('script');s.async=true;s.defer=true;s.src='https://umamimy.vercel.app/script.js';s.setAttribute('data-website-id','b22a4d8d-21d8-4b0e-af0c-2e17ab8c8d96');document.head.appendChild(s);}if(document.readyState==='complete'){setTimeout(l,1200);}else{window.addEventListener('load',function(){setTimeout(l,1200);});}})();`
          }}
        />
      </body>
    </html>
  );
}
