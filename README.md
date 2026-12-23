# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> OSINT

<!-- film -->
![Ten seconds of the console: one invented name, its certificate, its registration, its address with two more names on it, and its mailbox](docs/about/flow.gif)

Practice following a suspicious domain from its certificate to its mailbox.

**[Open it](https://siteq8.github.io/osint/)** | [How it works](https://siteq8.github.io/osint/about/) | [بالعربية](#بالعربية)
<!-- /film -->

A practice console for open source intelligence, which is what an analyst can learn about a name from public records without touching the system behind it. You choose a suspicious name and follow it through four records, and beside each answer is the public source it would come from.

The names, addresses and results are all made up, and every name ends in `.example`, the ending that belongs to nobody. The page looks nothing up and sends nothing anywhere.

## What each record holds

| Record | What it answers | Public sources |
|---|---|---|
| Certificate | When it was issued, how soon the log showed it, which of your words caught it, and how an Arabic name is written in the log | Certificate logs |
| Domain | When the name was registered and through whom, its name servers, its site and its mail server | Registration data (RDAP) and DNS |
| Address | Who operates it, where it is thought to be, the blocklists it is on, and the other names that answer from it | Regional address registries, routing tables, location databases, blocklists and passive DNS |
| Mailbox | The kind of mailbox, its SPF and DMARC, and whether it appears in a known breach | DNS, lists of mail providers and breach notification services |

Under each record is a short note on how an analyst would read it.

## What to try

1. Lower the score to 50. A gardening club appears: one of the words caught it, and its records show why it is harmless.
2. Open the address of the first name. Two more names answer from it, and each is a link to its own record.
3. Open the Arabic name. The log writes it in Latin letters that begin with `xn--`, so a search for the Arabic word alone would miss it.
4. Press "Let more names arrive". Seven come in, one every three seconds, and any below your score is left out.

## Open it on your machine

```bash
git clone https://github.com/SiteQ8/osint.git
```

Then open `docs/index.html` in a browser. It is one page, and there is nothing to install.

## What it does not do

- It asks no registry, name server or other service, and nothing you type leaves the browser.
- It blocks nothing. The button only marks the name in the list.
- The scores were set by hand for the sample. They show what a threshold does, not how a score is worked out.

To watch the real certificate logs, use [KWTCyberWatch](https://github.com/SiteQ8/KWTCyberWatch) or [Tayyar](https://github.com/SiteQ8/Tayyar).

Gather information about people and organisations only for lawful, defensive work.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The security operations chapter of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), asks the reader to watch the certificate logs for a day and say how each hit would be verified. This console is the place to rehearse it.

OSINT is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
تدرب على تتبع نطاق مشبوه من شهادته إلى بريده.

**[افتحها](https://siteq8.github.io/osint/)** | [شرحها](https://siteq8.github.io/osint/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

في فصل التشفير من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) تدريب يبحث فيه القارئ عن اسم نطاق في سجلات الشهادات ويكتب ما يجده، وهنا يتعلم كيف يقرأ ما وجده.

&rlm;OSINT من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE).
