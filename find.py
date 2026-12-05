import json, urllib.request, urllib.parse, os, re
UA={"User-Agent":"ApprenticeHubBot/1.0 (drrutled@users.noreply.github.com)"}
def api(**p):
    p.update(format="json")
    return json.load(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p),headers=UA),timeout=30))
os.makedirs("thumbs",exist_ok=True)
queries=["University of the Fraser Valley women trades","University of the Fraser Valley trades student welding","University of the Fraser Valley automotive student","University of the Fraser Valley electrical student","Try A Trade Skills Canada","Skills Canada competition","Skills Canada National Competition","women in trades Canada","female welder Canada","female electrician","female carpenter apprentice","University of the Fraser Valley heavy duty mechanics","University of the Fraser Valley culinary","Camosun College trades","BCIT trades student","SAIT trades student","Red River College trades"]
seen=set(); out=[]
for q in queries:
    try: r=api(action="query",generator="search",gsrsearch=q+" filetype:bitmap",gsrnamespace=6,gsrlimit=25,prop="imageinfo",iiprop="url|extmetadata|size",iiurlwidth=360)
    except Exception as e: print("ERR",q,e); continue
    for p in (r.get("query",{}).get("pages",{}) or {}).values():
        t=p["title"]
        if t in seen: continue
        seen.add(t); ii=p["imageinfo"][0]; m=ii.get("extmetadata",{})
        g=lambda k: re.sub("<[^>]+>","",m.get(k,{}).get("value",""))[:300]
        lic=g("LicenseShortName")
        if not re.search(r"CC BY|CC0|Public domain",lic,re.I) or "NC" in lic or "ND" in lic: continue
        if ii["width"]<1000: continue
        n=len(out); fn=f"thumbs/{n:03d}.jpg"
        try:
            open(fn,"wb").write(urllib.request.urlopen(urllib.request.Request(ii["thumburl"],headers=UA),timeout=30).read())
        except Exception as e: continue
        out.append(dict(n=n,q=q,title=t,lic=lic,licUrl=g("LicenseUrl"),by=g("Artist"),desc=g("ImageDescription"),w=ii["width"],h=ii["height"],url=ii["url"]))
json.dump(out,open("thumbs/index.json","w"),indent=1)
print(len(out),"candidates")
