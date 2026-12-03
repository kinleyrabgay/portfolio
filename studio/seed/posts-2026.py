import json

ROOT = "/Users/rabgay/Desktop/Portfolio"


def body(parts):
    out = []
    for i, (kind, text) in enumerate(parts):
        if kind == "code":
            lang, code = text
            out.append({"_type": "codeBlock", "_key": f"b{i}", "language": lang, "code": code})
            continue
        out.append({
            "_type": "block", "_key": f"b{i}", "style": "h2" if kind == "h2" else "normal", "markDefs": [],
            "children": [{"_type": "span", "_key": f"b{i}s", "text": text, "marks": []}],
        })
    return out


def post(slug, title, excerpt, date, tags, cover, alt, parts):
    return {
        "_id": f"post-{slug}", "_type": "post", "title": title,
        "slug": {"_type": "slug", "current": slug}, "excerpt": excerpt, "publishedAt": date, "tags": tags,
        "cover": {"_type": "image", "alt": alt, "_sanityAsset": f"image@file://{ROOT}/public/blog/{cover}/cover.png"},
        "body": body(parts),
    }


motif = post(
    "motif-lottie-renderer-from-scratch",
    "Motif: writing a Lottie renderer from scratch",
    "Why I built a browser studio for Lottie animations on my own renderer - about 2,200 lines of dependency-free JavaScript on Canvas 2D - and what the format taught me along the way.",
    "2026-10-30T09:00:00.000Z", ["React", "Canvas", "Animation"], "motif",
    "The Motif landing page: Motion design, made for the web.",
    [
        ("p", "Lottie is the standard format for small, resolution-independent animations on the web, iOS and Android. The catch is the toolchain: you usually need After Effects to make one and a hosted service to tweak one. Motif does both in the browser, with no account and no install."),
        ("p", "It is a keyframe editor, a page of Lottie power tools and an embeddable interactive player. Underneath all three is a renderer I wrote from the format up."),
        ("h2", "Why write a renderer at all"),
        ("p", "An editor has to show exactly what it will export, frame by frame, while you drag keyframes around. Owning the renderer meant I could make the editor and the player agree by construction, add interactions standard Lottie does not have, and keep the whole thing readable end to end. It came out at about 2,200 lines of dependency-free JavaScript drawing to Canvas 2D."),
        ("h2", "Three layers, each blind to the one above"),
        ("code", ("text", "App (React)   src/pages, src/components   landing, gallery, tuner, editor\nStudio        src/studio                  editor model -> Lottie JSON, tuning, export\nRenderer      src/lottie                  dependency-free Lottie player")),
        ("p", "The renderer knows nothing about React or the editor, and the studio knows nothing about React. That rule kept most of the logic in plain JavaScript that runs under node --test, so the hard parts are tested without a browser."),
        ("h2", "What a frame actually is"),
        ("p", "A Lottie file is an After Effects composition exported to JSON. Nothing in it is video; the player rebuilds every frame from data. For each frame it finds the keyframe segment that contains the current time, eases the progress with the same cubic-bezier math as CSS, and interpolates each value. Position can follow a spatial bezier, so an arc-length table keeps the eased speed constant along the curve."),
        ("p", "Shapes read top to bottom like the After Effects layer panel: a fill or stroke paints every path above it in the same group. The renderer walks the list bottom-up, collects those paths, and applies modifiers in order - trim paths with de Casteljau subdivision, round corners, merge paths with canvas clipping, repeaters that clone with a cumulative transform. Track mattes render on scratch canvases and combine with destination-in or destination-out."),
        ("h2", "Interactions Lottie does not have"),
        ("p", "Standard Lottie plays and loops. Motif ships a web component, <motif-player>, at about 13 KB gzipped, with hover, click, scroll, in-view and cursor-follow triggers, ping-pong playback and named segments exported as markers. You can test every trigger in a sandbox inside the editor before exporting."),
        ("h2", "AI that runs on your key"),
        ("p", "The assistant takes a plain-language request and builds the change in the editor with Claude, OpenAI, Gemini, OpenRouter or a local model. Keys stay in your browser; Motif never proxies or resells AI. Projects autosave to IndexedDB, so the studio works local-first and backups move everything between machines."),
        ("h2", "What I would tell myself on day one"),
        ("p", "Write the support matrix early. Knowing exactly what is supported - and what is not yet, like expressions, 3D layers and mask feathering - turned a vague feeling of incompleteness into a list I could work through. And keep the renderer boring: plain functions, no framework, one file per responsibility. It is the part everything else stands on."),
    ],
)

drinlen = post(
    "drinlen-interest-first",
    "Drinlen: interest first, consent next, money last",
    "Designing a citizen-led site that measures how many Bhutanese want to give back - and why it collects no money, shows only totals, and keeps every name private.",
    "2026-11-05T09:00:00.000Z", ["Next.js", "Supabase", "Product design"], "drinlen",
    "The Drinlen page: He gave us everything. Now the people give back.",
    [
        ("p", "Drinlen means repaying kindness. The idea was simple: many Bhutanese want to give back to His Majesty the King, His Holiness the Je Khenpo and the nation. The hard part was the order of things."),
        ("h2", "The wrong order"),
        ("p", "Collecting money before consent from the Royal Office and the Zhung Dratshang would be the wrong order. So the first version had to do something smaller and more honest: show real public interest, and take no payments at all."),
        ("h2", "A pledge of intent"),
        ("p", "A pledge is a name, a dzongkhag, who you want to give back to, and roughly what you would offer - from your time only, up to Nu 50,000. Nothing is charged. A live counter shows the totals for His Majesty, the Je Khenpo and the nation, and that is all the public page ever shows."),
        ("h2", "Privacy as a database rule, not a promise"),
        ("p", "Names and phone numbers stay private because the database will not hand them out. The pledges table has row level security on: anonymous visitors can insert, never read. The page reads only aggregate numbers through one SQL function."),
        ("code", ("text", "pledges        RLS on, anonymous: insert only\nget_stats()    totals only - what the public page reads\ndashboard      individual pledges, for the organisers")),
        ("p", "That split meant the privacy story did not depend on the frontend being careful. Even a bug in the page could not leak a list of names."),
        ("h2", "108 chortens"),
        ("p", "Numbers alone felt cold for something this personal. The journey page turns every name into one more chorten in a line of 108 along the Mau Chhu in Gelephu, so each pledge adds something you can see without exposing who made it."),
        ("h2", "What going public required"),
        ("p", "The checklist before launch was mostly about restraint: keep the disclaimer that the site is not affiliated with the Royal Office or the Zhung Dratshang, show no bank details, QR codes or payment links until approval from the Department of Law and Order, and have the Dzongkha spelling verified by the Dzongkha Development Commission."),
        ("p", "The stack was deliberately small - Next.js 16 with the App Router, shadcn/ui and Supabase - because the interesting decisions were never technical. They were about sequence: interest first, consent next, money last."),
    ],
)

portfolio = post(
    "rebuilding-my-portfolio",
    "Rebuilding my portfolio: everything editable, nothing invented",
    "Notes from rebuilding kinleyrabgay.com on Next.js 16 and Sanity - subdomains for sites I sell, a CMS behind every word, and three bugs that only showed up once real content arrived.",
    "2026-12-03T10:00:00.000Z", ["Next.js", "Sanity", "Design systems"], "portfolio",
    "The kinleyrabgay.com home page with the name set large.",
    [
        ("p", "My old portfolio did its job, but every change meant a code change, and parts of it had quietly gone stale. I rebuilt it with three rules: research every section against real products before designing it, keep every word editable in a CMS, and never show a number or a claim I cannot back up."),
        ("h2", "Research before pixels"),
        ("p", "Each section started with references from real sites rather than a blank canvas - the article layout from publications, the experience timeline from the way companies group roles, the footer from studio sites. It slowed the first draft down and sped up every revision, because a decision had a reason I could point to."),
        ("h2", "Sites I sell, each on its own subdomain"),
        ("p", "Some of what I build is for sale, and a buyer should be able to try a site live. Next.js 16 replaces middleware with proxy.ts, which made this a few lines: a request for slug.kinleyrabgay.com is rewritten to a preview route for that site."),
        ("code", ("ts", "// proxy.ts (simplified)\nconst sub = subdomainOf(host); // \"lumen.kinleyrabgay.com\" -> \"lumen\"\nif (sub && sub !== \"www\") {\n  url.pathname = `/preview/${sub}`;\n  return NextResponse.rewrite(url);\n}")),
        ("h2", "A CMS behind every word"),
        ("p", "Projects, posts, jobs, services, tools, section headings, page titles, the resume PDF - all of it lives in Sanity now. Each list falls back to built-in content while its type is empty, and one published document switches it over, so the site never renders blank while content is being moved in."),
        ("h2", "Three bugs real content found"),
        ("p", "The first was images. Case-study screenshots were 2880 pixels wide and up to 4.4 MB each, and the default image optimizer stalled resizing them on first request - some covers rendered blank. A custom image loader now asks Sanity's image CDN for the exact width and a modern format instead. One cover went from 4.4 MB to 28 KB."),
        ("p", "The second was scrolling that sometimes did nothing. The smooth-scroll library needs its own stylesheet, and it had never been loaded, so it and native scrolling fought each other now and then. One import fixed it."),
        ("p", "The third was a hand-tuned pixel offset on the timeline dots that drifted a few pixels off their line. The fix was to stop doing arithmetic: the dot and the line now share one centred column, and the dot box is exactly one title line tall."),
        ("h2", "Rules that kept it clean"),
        ("p", "Every file stays under 100 lines, which forces small components with one job. Shared pieces - section bodies, sub-headers, buttons, tags - live in one place so every section lines up on the same grid. And a lint rule bans the long dash, because a portfolio should sound like the person who wrote it."),
        ("p", "The most useful rule was the last one I listed at the start: nothing invented. Placeholder numbers and sample credentials are easy to leave in. Taking them out made the site smaller and a lot more honest."),
    ],
)

with open(f"{ROOT}/studio/seed/posts-2026.ndjson", "w") as f:
    for d in (motif, drinlen, portfolio):
        f.write(json.dumps(d, ensure_ascii=False) + "\n")
print("ok")
