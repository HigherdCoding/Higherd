"""Dropi on hi-gherd.com: the front page and the use case pages, plus sitemap.xml and robots.txt.

    python tools/dropi.py

Dropi is the Higherd customer assistant, the same one as on job-export.com and higherd.de
(assets/dropi/dropi.{js,css,webp} are copies of the Job Export site's src/static files; keep them in sync).
On a use case page it does one job: someone who came for this case should find the way to buy here
(the solution behind the demo, the benefit, a call) before anything else. Other Higherd sites are
only the fallback, and only once they are live.

The use cases are not in any menu; they are found through search, so they are indexable and listed
in sitemap.xml. The company pages under /site/ stay noindex (their canonical is www.higherd.de).
The block between the dropi markers is rewritten on every run, so the script can run again safely.
"""
import html
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGIN = 'https://hi-gherd.com'
START, END = '<!-- dropi:start -->', '<!-- dropi:end -->'
HEAD_START, HEAD_END = '<!-- dropi:css:start -->', '<!-- dropi:css:end -->'

COMMON = {
    'open': 'Open Dropi – guide', 'close': 'Close', 'quiet': 'Hide tip',
    'hello': "Hi, I'm Dropi.", 'show': 'Show me the way',
    'more': 'Not here? The other Higherd sites:',
    'elsewhere': [
        # switch on once job-export.com is public
        {'label': 'Specialist placement – job-export.com', 'href': 'https://www.job-export.com/en/', 'live': False},
    ],
}
DEMO = {'label': 'Book a demo', 'href': '/site/en/demo/'}
HDE = 'https://www.higherd.de/en/'  # the project pages live on higherd.de
BENEFIT = {'label': 'Calculate the benefit', 'href': '/site/en/business-impact/'}
SOLUTIONS = {'label': 'All solutions', 'href': '/site/en/solutions/'}

PAGES = {
    # page: (indexable use case?, tip, routes)
    '': (True, 'Looking for something specific? I’ll take you straight there.', [
        SOLUTIONS,
        {'label': 'Our work', 'href': '/site/en/our-work/'},
        BENEFIT,
        DEMO,
    ]),
    'wi-demo-2026': (True, 'Want this candidate comparison for your own roles? I’ll show you how.', [
        {'label': 'Workforce Intelligence', 'href': '/site/en/solution-category/hwi/'},
        {'label': 'Talent Matching Platform', 'href': '/site/en/solution/talent-matching-platform/'},
        BENEFIT, DEMO,
    ]),
    'wi-demo-2026-UC07': (True, 'Want approvals and hiring this connected on your project? I’ll show you how.', [
        {'label': 'Workforce Intelligence', 'href': '/site/en/solution-category/hwi/'},
        {'label': 'Engineering recruiting', 'href': '/site/en/solution/engineering-recruiting-and-headhunting/'},
        BENEFIT, DEMO,
    ]),
    'wi-demo-2026-UC09': (True, 'Delivery falling behind? See how to staff it – I’ll show you the way.', [
        {'label': 'Workforce Management', 'href': '/site/en/solution-category/hwm/'},
        {'label': 'Digital teams as a service', 'href': HDE + 'solution/digital-teams-as-a-service/'},
        BENEFIT, DEMO,
    ]),
    'pi-demo-2026-UC01': (True, 'Want every review this connected on your project? I’ll show you how.', [
        {'label': 'Project Management', 'href': HDE + 'solution-category/hpm/'},
        {'label': 'BIM & plan management', 'href': HDE + 'solution/bim-plan-management/'},
        {'label': 'Talk to us about your project', 'href': HDE + 'contact/'},
    ]),
    'pi-demo-2026-UC05': (True, 'Same plans for several clients? I’ll show you how to stop starting again.', [
        {'label': 'Workflow automation', 'href': HDE + 'solution/workflow-automation/'},
        {'label': 'Project Intelligence', 'href': HDE + 'solution-category/hpi/'},
        {'label': 'Talk to us about your project', 'href': HDE + 'contact/'},
    ]),
}


def markup(page, tip, routes):
    e = html.escape
    img = '<img src="/assets/dropi/dropi.webp" alt="" width="%d" height="%d">'
    links = ''.join('<li><a href="%s" data-dropi-route="%s">%s</a></li>' % (e(r['href']), e(r['href']), e(r['label']))
                    for r in routes)
    other = ''.join('<li><a href="%s" target="_blank" rel="noopener" data-dropi-route="%s">%s</a></li>'
                    % (e(o['href']), e(o['href']), e(o['label'])) for o in COMMON['elsewhere'] if o.get('live'))
    more = '<p class="dropi__more">%s</p><ul class="dropi__else">%s</ul>' % (e(COMMON['more']), other) if other else ''
    return ('<div class="dropi" data-dropi data-page="%s" hidden>'
            '<div class="dropi__panel" id="dropi-panel" role="dialog" aria-labelledby="dropi-title" hidden>'
            '<button class="dropi__x" type="button" data-dropi-close aria-label="%s">×</button>'
            '<div class="dropi__head">%s<p class="dropi__title" id="dropi-title">%s</p></div>'
            '<p class="dropi__text">%s</p><ul class="dropi__routes">%s</ul>%s</div>'
            '<div class="dropi__bubble" role="status" hidden>'
            '<button class="dropi__tip" type="button" data-dropi-open>%s<strong>%s →</strong></button>'
            '<button class="dropi__x" type="button" data-dropi-quiet aria-label="%s">×</button></div>'
            '<button class="dropi__btn" type="button" aria-controls="dropi-panel" aria-expanded="false" aria-label="%s">%s</button>'
            '</div>') % (page or 'home', e(COMMON['close']), img % (38, 48), e(COMMON['hello']), e(tip), links, more,
                         e(tip), e(COMMON['show']), e(COMMON['quiet']), e(COMMON['open']), img % (64, 81))


def between(s, start, end, block, anchor):
    pat = re.compile(re.escape(start) + '.*?' + re.escape(end), re.S)
    new = start + block + end
    if pat.search(s):
        return pat.sub(lambda m: new, s, count=1)
    i = s.rindex(anchor)
    return s[:i] + new + '\n' + s[i:]


def main():
    version = int(os.path.getmtime(os.path.join(ROOT, 'assets', 'dropi', 'dropi.js')))
    urls = []
    for page, (index, tip, routes) in PAGES.items():
        path = os.path.join(ROOT, page, 'index.html')
        with open(path, encoding='utf-8') as f:
            s = f.read()
        s = between(s, HEAD_START, HEAD_END,
                    '<link rel="stylesheet" href="/assets/dropi/dropi.css?v=%d">' % version, '</head>')
        s = between(s, START, END,
                    markup(page, tip, routes) + '<script src="/assets/dropi/dropi.js?v=%d" defer></script>' % version,
                    '</body>')
        url = ORIGIN + '/' + (page + '/' if page else '')
        if index and page:
            # use cases: found through search, so indexable with their own address as canonical
            s = re.sub(r'<meta name="robots" content="[^"]*">', '<meta name="robots" content="index, follow">', s, count=1)
            if 'rel="canonical"' not in s:
                s = s.replace('</title>', '</title>\n<link rel="canonical" href="%s">' % url, 1)
        if index:
            urls.append(url)
        with open(path, 'w', encoding='utf-8', newline='') as f:
            f.write(s)
    with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + ''.join('<url><loc>%s</loc></url>\n' % u for u in urls) + '</urlset>\n')
    with open(os.path.join(ROOT, 'robots.txt'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('User-agent: *\nAllow: /\nSitemap: %s/sitemap.xml\n' % ORIGIN)
    print('dropi on %d pages; sitemap: %d urls' % (len(PAGES), len(urls)))


if __name__ == '__main__':
    main()
