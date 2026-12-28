---
id: policy-cookies
title: Cookie and browser storage notice
summary: "The only cookies and browser storage neon1.tech and 1NEON use, and why."
type: policy
status: adopted
updated: 2026-12-28
created: 2026-11-06
edition: "2.2"
consumers: [site, knowledge, ai]
pdf: true
published: "https://neon1.tech/1NEON/cookies"
origin: neon1-1NEON apps/web/src/legal/cookie-notice.md
---

# Cookies and browser storage

*Last updated December 28, 2026.* This edition adds the items the website's monitoring, preferences, and forms save in your browser.

This notice is part of the [privacy and data policy](https://neon1.tech/1NEON/privacy) and lists every cookie and item neon1 saves in your browser. neon1.tech monitors its public pages for security and to see how they're used, as the [privacy policy](https://neon1.tech/1NEON/privacy) says, and you can turn that off with **preferences** at the foot of a page. The 1NEON portal has no analytics, and neither uses advertising.

## neon1.tech

The website's cookies keep your monitoring choices and your look. Other items stay on your device. The theme and mode items shared with the portal are listed with its storage below.

| Saved item | What it's for | How long it lasts |
|---|---|---|
| `neon1.visitor` (local storage) | A random ID so website monitoring recognizes a return visit | Until 90 days after its last use, or until you turn monitoring or returns off, or clear it |
| `neon1.visitor.at` (local storage) | When the return-visit ID was last used | Until 90 days after its last use, or until you turn monitoring or returns off, or clear it |
| `neon1.visit` and `neon1.visit.seq` (session storage) | A random ID for one visit, and the order of its recording | Until the tab closes |
| `neon1.privacy` and `neon1.privacy.seen` (local storage) | Your choice about monitoring, and when you closed the notice. The notice shows again after 6 months | Until you clear it |
| `neon1.privacy.skip` (local storage) | The parts of monitoring you turned off | Until you change it or clear it |
| `neon1.privacy.ok` (local storage) | That you pressed OK or Allow, or turned on activity or sources, for recordings and finer detail | Until you turn monitoring off or clear it |
| `neon1.visit.typed` (session storage) | That you typed, pasted, or autofilled during this visit | Until the tab closes |
| `neon1.privacy.return-migrated.v1` (local storage) | That your earlier return-visit choice was carried forward | Until you clear it |
| `neon1_privacy` (cookie) | The same choices, so your browser doesn't drop them after a week away | 400 days after your last visit, or until you clear it |
| `n1_look` (cookie, on neon1.tech and its subdomains) | Your theme, light, dark or system, size, and motion, so neon1's pages follow one choice. It's read only by neon1's own pages | Up to 400 days, or until you clear it |
| `neon1.prefs` (local storage) | The same choice, for browsers that don't send the cookie | Until you clear it |
| `neon1.prefs.` and a product's name (local storage) | Your own choice for that one product, when you turn on **Use here only** | Until you turn it off, or clear it |
| `neon1.fill.` and a document's id (local storage) | What you write in a Knowledge Center form or template, so it's there when you come back. It never leaves this browser | Until you press **Start over** on that page, or clear it |
| `neon1.fill.view` (local storage) | That you chose one column for forms and templates on a phone | Until you switch back, or clear it |
| `neon1.rain` (local storage) | The rain settings you pick: grid or free, the characters, and pause | Until you clear it |
| `n1.entries` (session storage) | How far down you had scrolled on each page in this tab's history, so Back, Forward, and reload land where you were | Until the tab closes |
| `neon1.theme.shared` (local storage) | That you picked a look in this browser, so neon1.tech and 1NEON both follow it | Until you clear it |
| `neon1.reload:` and a page's path (session storage) | That a page whose styles failed to load was already reloaded once, so it can't loop | Until the page loads cleanly or the tab closes |

## The 1NEON portal

The portal uses only the cookies it needs to sign you in and keep you signed in:

| Cookie | What it's for | How long it lasts |
|---|---|---|
| `__Secure-1neon_at` | Keeps you signed in (access token) | 15 minutes |
| `__Secure-1neon_rt` | Renews your sign-in without asking again | Up to 30 days, or until you sign out. Without "remember me", until you close the browser |
| `__Secure-1neon_step` | Holds a sign-in in progress between steps | 5 minutes |
| `__Secure-1neon_rm` | Remembers your "remember me" choice during sign-in | 5 minutes |
| `__Secure-1neon_flow` | Protects sign-in with Google, which is turned off today, so it isn't set | 10 minutes |
| Sign-in service cookies on auth.neon1.tech | Protect the sign-in step (Amazon Cognito) | Your sign-in session |

These cookies are strictly necessary, can only be read by the portal's own server, and are never used for advertising or analytics or shared, so the portal shows no cookie consent banner. If you block them, you can't sign in.

The portal also saves, on your device only:

| Saved item | What it's for | How long it lasts |
|---|---|---|
| `1neon.last` (local storage) | Whether you were last signed in, so a reload starts on the right background | Until you clear it |
| `1neon.email` (local storage) | With Remember me ticked, the email you signed in with, so it's filled in next time. Unticked, it's cleared | Until you sign in with Remember me unticked, or clear it |
| `1neon.lastOrg` (local storage) | The organization you last had open, so pages outside one (your profile, the FAQs) keep its menu | Until you clear it |
| `1neon.signup` (local storage) | Whether free-account sign-up was open when you last opened sign-in, so the page shows the right wording at once | Until you clear it |
| `neon1.theme` and `neon1.theme.business` (local storage) | Older theme choices, read only to migrate | Until you clear them |
| `neon1.style` (local storage) | Matrix or Sentinel, shared with neon1.tech | Until you clear it |
| `neon1.mode` (local storage) | Light or dark mode, kept when switching themes and shared with neon1.tech | Until you clear it |
| `1neon.motion` (local storage) | That you chose **Reduced** motion on your profile, which turns 1NEON's animations off in this browser | Until you choose **Smooth** again, or clear it |
| `1neon.face-ask.` and an organization's ID (local storage) | Admins only: that you chose **Not now** when Home asked where to see your business, so it stops asking in this browser | Until you clear it |
| `1neon.signin` (session storage) | Your email and the sign-in step in progress, so a reload mid sign-in returns to the code step. The code itself is never saved | 5 minutes, or until the tab closes |
| `1neon.projects.view`, `1neon.projects.view.sort` (local storage) | Whether you last looked at projects as a list or a timeline, and how you sorted them | Until you clear it |
| `1neon.tour-offered` (session storage) | That the welcome tour was already offered, so it isn't offered again in this tab | Until the tab closes |
| `1neon.entries` (session storage) | How far down you had scrolled on each page in this tab's history, so Back, Forward, and reload land where you were | Until the tab closes, or you sign out |
| `1neon.scroll` (session storage) | The older scroll record, kept per section; removed the next time the portal opens | Until then |
| `1neon.chat.draft.` and an organization's ID (local storage) | A chat message you've typed and not sent, so closing the page loses nothing | Until you send it or clear it |
| `1neon.peeked` (session storage) | That the chat button already showed its label once in this tab | Until the tab closes |
| `1neon-export` (the browser's private file storage) | Admins only: the zip from **Download everything** while it's built, so a large export doesn't fill memory. Never sent anywhere; your browser copies it to your downloads | 30 minutes after it's saved; if you close the tab sooner, the next time you open Settings or start an export |

Your other preferences are saved with your account.

The interactive demo (neon1.tech/1NEON/demo) and the guided walkthrough (neon1.tech/1NEON/live) run entirely in your browser. Once their pages and files have loaded from neon1.tech, they make no further calls: nothing you do in them is sent to me or to anyone else, and they use no analytics, fonts, or media from other sites. The interactive demo keeps your changes where your browser allows, and otherwise lasts until you close or reload the tab. The guided walkthrough starts from fresh fictional data on every load and never saves its data.

| Saved item | What it's for | How long it lasts |
|---|---|---|
| `1neon-demo` (IndexedDB) | Interactive demo only: its sample data and any files you add, so it survives a reload | Until you choose Start over or clear site data |
| `1neon.devUser` (local storage) | Interactive demo: which sample person you chose to be | Until you clear it |
| `1neon.liveUser` (local storage) | Guided walkthrough: which fictional person is signed in on screen | Until you clear it; the walkthrough resets it on every load |
| `1neon.live` (session storage) | Guided walkthrough: the chapter playing, so a reload picks up there (from fresh data) | Until the tab closes |
| `1neon.liveFrom` (session storage) | Guided walkthrough: the page and answer you opened it from, so Exit takes you back there | Until the tab closes |
| `1neon.liveSpeed` (local storage) | The walkthrough speed you picked | Until you clear it |

If I add more cookies or storage, I'll update this notice.
