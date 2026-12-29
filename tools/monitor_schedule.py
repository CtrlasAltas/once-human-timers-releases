"""Conservative official-announcement monitor. Only date metadata is published."""
import datetime as dt
import json
import re
import urllib.request
from urllib.parse import urljoin,urlparse
from html.parser import HTMLParser
from pathlib import Path
from zoneinfo import ZoneInfo
import os

HOST = "https://www.oncehuman.game"
def official(url):
    p=urlparse(url)
    return p.scheme=="https" and p.hostname in ("www.oncehuman.game","oncehuman.game") and p.path.startswith("/news/")
class OfficialRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        if not official(newurl): raise ValueError("Non-official redirect")
        return super().redirect_request(req,fp,code,msg,headers,newurl)
def fetch(url):
    if not official(url): raise ValueError("Non-official URL")
    opener=urllib.request.build_opener(OfficialRedirect())
    with opener.open(urllib.request.Request(url,headers={"User-Agent":"Once-Human-Timers-Schedule-Monitor"}),timeout=20) as r:
        raw=r.read(2_000_001)
        if len(raw)>2_000_000: raise ValueError("Page too large")
        return raw.decode("utf-8",errors="replace")
class Page(HTMLParser):
    def __init__(self):
        super().__init__();self.links=[];self.text=[];self.skip=0
    def handle_starttag(self,tag,attrs):
        if tag in ("script","style"): self.skip+=1
        if tag=="a":
            href=dict(attrs).get("href","")
            if href:self.links.append(href)
    def handle_endtag(self,tag):
        if tag in ("script","style"):self.skip=max(0,self.skip-1)
    def handle_data(self,data):
        if not self.skip:self.text.append(data)
def page(url):
    p=Page();p.feed(fetch(url));return p
schedule_path=Path("schedule.json")
schedule=json.loads(schedule_path.read_text())
now=dt.datetime.now(dt.timezone.utc)
current=dt.datetime.fromisoformat(schedule["nextUpdate"].replace("Z","+00:00"))
links=set()
for url in (HOST+"/news/update/",HOST+"/news/devBlog/"):
    try:
        for href in page(url).links:
            article=urljoin(url,href)
            if official(article) and re.search(r"/\d{8}/\d+_\d+\.html$",article):
                links.add(article)
    except Exception as e: print("Feed unavailable:",type(e).__name__)
# Only exact, explicit next-update sentences carrying a Pacific time zone.
# Skip guesses, vague seasonal text, and dates without an explicit time.
pattern=re.compile(r"\b(?:the\s+)?next\s+update\s+(?:is\s+scheduled\s+for|will\s+(?:be\s+released|take\s+place)\s+on)\s+([A-Za-z]+\s+\d{1,2})(?:,\s*(\d{4}))?,?\s+(?:at\s+)?(\d{1,2}):(\d{2})\s*(AM|PM)?\s*(PT|PST|PDT)\b",re.I)
candidates=[]
season_links=[]
for url in sorted(links,reverse=True)[:12]:
    try:
        body=" ".join(" ".join(page(url).text).split())
        article_day=dt.datetime.strptime(re.search(r"/(\d{8})/",url).group(1),"%Y%m%d")
        if re.search(r"\b(?:visional\s+season|dissonant resonance)\b.{0,150}\b(?:ends|end date|ending)\b",body,re.I):
            season_links.append(url)
        for match in pattern.finditer(body):
            md,year,h,m,meridiem,zone=match.groups()
            parsed=dt.datetime.strptime(md+" "+(year or str(article_day.year)),"%B %d %Y")
            if not year and parsed.date()<article_day.date() and article_day.month==12:
                parsed=parsed.replace(year=parsed.year+1)
            hour=int(h)
            if meridiem:
                if not 1<=hour<=12:continue
                hour=hour%12+(12 if meridiem.upper()=="PM" else 0)
            candidate=parsed.replace(hour=hour,minute=int(m),tzinfo=ZoneInfo("America/Los_Angeles")).astimezone(dt.timezone.utc)
            if now<candidate<now+dt.timedelta(days=45) and candidate>current:
                candidates.append((candidate,url))
    except Exception as e: print("Article skipped:",type(e).__name__)
# Conflicting dates need manual review. Never infer season end.
dates={c[0] for c in candidates}
if len(dates)==1:
    candidate,url=max(candidates)
    schedule["nextUpdate"]=candidate.isoformat().replace("+00:00","Z")
    schedule["updateSource"]=url
    schedule["revision"]+=1
    schedule_path.write_text(json.dumps(schedule,indent=2)+"\n")
    print("New explicit update announcement:",schedule["nextUpdate"],url)
else:
    print("No unique newer explicit maintenance announcement; schedule unchanged.")
if season_links:
    print("Season end evidence candidates for manual review:",*season_links,sep="\n")
