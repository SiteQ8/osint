<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="OSINT">
  </picture>
</p>
<!-- /logo -->

# OSINT

A practice console for open source intelligence, which is what an analyst can learn about a name from public records without touching the system behind it. You choose a suspicious name and follow it through four records, and beside each answer is the public source it would come from.

The names, addresses and results are all made up. The page looks nothing up and sends nothing anywhere.

Open it at **https://siteq8.github.io/osint/**

![The console with the certificate of a made-up name open](docs/about/shot-en.webp)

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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

OSINT is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). Public records change, and a domain registration now usually hides who holds the name. A change like that goes into the tables here first, and the book’s account of reconnaissance follows. It adds:

- What the public records say about a suspicious name, and which of them answers each question (chapter 2, Threat Actors and Landmark Incidents)
- One shared address that leads to the other names of a campaign (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- An exercise: ask the same records about your own organisation, and see what an outsider sees (chapter 20, Offensive Security and Assurance)

The [About page](https://siteq8.github.io/osint/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

شاشة تدريب على جمع المعلومات من المصادر العلنية، تتتبع فيها اسما مشبوها من شهادته إلى تسجيله وعنوانه وبريده، وأمام كل جواب مصدره.

أعدها [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

السجلات العلنية تتغير، فتسجيل النطاق اليوم يحجب في الغالب اسم صاحبه، وكل تغير مثله يدخل جداول الأداة أولا ثم يعدل عليه شرح الكتاب لمرحلة الاستطلاع.

- ما تقوله السجلات العلنية عن اسم مشبوه، وأي سجل منها يجيب عن كل سؤال (الفصل 2، التهديدات والمهاجمون)
- تمرين يسأل فيه القارئ السجلات نفسها عن اسم جهته، ليعرف ما يراه الغريب منها (الفصل 2، التهديدات والمهاجمون)
- عنوان واحد يقود إلى بقية أسماء الحملة (الفصل 14، مراقبة الأمن والعمليات الأمنية)

في [صفحة عن الأداة](https://siteq8.github.io/osint/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).
