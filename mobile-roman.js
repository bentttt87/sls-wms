// WMS SLS branding — official horizontal QUADRA ROMAN.
(function syncQuadraRomanBrand(){
  const SRC='quadra-roman-logo.svg?v=20261208-v2';
  function logo(width){
    const wrap=document.createElement('div');
    wrap.className='brand-stack-v95 brand-horizontal-official';
    wrap.style.cssText='display:flex;align-items:center;justify-content:center;background:#fff;border-radius:10px;padding:8px 10px;overflow:hidden;flex:0 0 auto;box-shadow:0 2px 8px rgba(0,0,0,.10);';
    wrap.style.width=(width+20)+'px';
    wrap.innerHTML='<img src="'+SRC+'" alt="QUADRA ROMAN" style="display:block;width:'+width+'px;max-width:100%;height:auto;object-fit:contain">';
    return wrap;
  }
  function apply(){
    document.querySelectorAll('.mark').forEach(m=>{
      m.innerHTML='';m.style.cssText+=';background:transparent;padding:0;width:auto;height:auto;border-radius:0;overflow:visible;';
      m.appendChild(logo(150));
    });
    document.querySelectorAll('.desk-brand').forEach(b=>{
      b.querySelectorAll('img,.brand-stack-v94,.brand-stack-v95,.brand-horizontal-official').forEach(x=>x.remove());
      b.style.alignItems='center';b.insertBefore(logo(230),b.firstChild);
    });
    document.querySelectorAll('img.roman-logo,img[src*="roman-logo"],img[alt="ROMAN"],img[alt="Roman"]').forEach(img=>{
      img.replaceWith(logo(img.closest('.desk-brand')?230:150));
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
  [250,700,1500].forEach(ms=>window.setTimeout(apply,ms));
})();

// WMS patch chain. v98 retires size/quota/zoning; v100 makes SAP PGI the official Stock Out gate.
// v108 adds Warehouse Execution Control. v109 makes Breakage Monitoring the single breakage input source.
(function loadWmsPatches(){
  const eco=document.createElement('script');eco.src='ecosystem_v72.js?v=20260909';eco.defer=false;
  eco.onload=()=>{
    const p81=document.createElement('script');p81.src='wms_permissions_v81.js?v=20260911';p81.defer=false;
    p81.onload=()=>{
      const p82=document.createElement('script');p82.src='wms_spv_opening_v82.js?v=20260912';p82.defer=false;
      p82.onload=()=>{
        const p83=document.createElement('script');p83.src='wms_receiving_autodoc_v83.js?v=20260914c';p83.defer=false;
        p83.onload=()=>{
          const p84=document.createElement('script');p84.src='wms_receiving_access_v84.js?v=20260912';p84.defer=false;
          p84.onload=()=>{
            const p85=document.createElement('script');p85.src='wms_location_detail_v85.js?v=20260912';p85.defer=false;
            p85.onload=()=>{
              const p86=document.createElement('script');p86.src='wms_location_capacity_v86.js?v=20260912';p86.defer=false;
              p86.onload=()=>{
                const p98=document.createElement('script');p98.src='wms_remove_quota_v88.js?v=20260914c';p98.defer=false;
                p98.onload=()=>{
                  const clean=document.createElement('script');clean.src='wms_quota_cleanup_v90.js?v=20260914c';clean.defer=false;
                  clean.onload=()=>{
                    const role=document.createElement('script');role.src='wms_roles_v92.js?v=20260914b';role.defer=false;
                    role.onload=()=>{
                      const pgi=document.createElement('script');pgi.src='wms_pgi_v100.js?v=20260915b';pgi.defer=false;
                      pgi.onload=()=>{
                        const dash=document.createElement('script');dash.src='wms_dashboard_v108.js?v=20260916a';dash.defer=false;
                        dash.onload=()=>{
                          const brk=document.createElement('script');brk.src='wms_breakage_bridge_v109.js?v=20260923a';brk.defer=false;document.head.appendChild(brk);
                        };
                        document.head.appendChild(dash);
                      };
                      document.head.appendChild(pgi);
                    };
                    document.head.appendChild(role);
                  };
                  document.head.appendChild(clean);
                };
                document.head.appendChild(p98);
              };
              document.head.appendChild(p86);
            };
            document.head.appendChild(p85);
          };
          document.head.appendChild(p84);
        };
        document.head.appendChild(p83);
      };
      document.head.appendChild(p82);
    };
    document.head.appendChild(p81);
  };
  document.head.appendChild(eco);
})();
