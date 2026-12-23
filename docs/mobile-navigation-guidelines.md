# Mobile navigation guidelines

**Status: built and tested on 22 December 2026.** Code: [MobileNav.tsx](../src/components/common/MobileNav.tsx) and [MenuSheet.tsx](../src/components/common/MenuSheet.tsx).

## 1. The five items

| Place | Your proposal | Built |
| --- | --- | --- |
| 1 | Home | **Home** |
| 2 | About | **Products** |
| 3 | Products | **Quality** |
| 4 | Quality | **Contact** |
| 5 | Menu | **Menu** |

One change: **Contact instead of About.** A buyer on a phone finds a material, checks the paperwork and asks a question, so those three steps should each be one tap away. About is normally read once. It becomes the first group inside Menu.

This is a judgement from the sitemap and the four journeys in [seo-implementation.md](seo-implementation.md), not from visitor data, because the site has no visitors yet. After three months of real use, compare taps per item and change the list if the numbers disagree.

| Item | Opens | Counts as active on |
| --- | --- | --- |
| Home | `/` | `/` |
| Products | `/products` | Every page under `/products` |
| Quality | `/quality` | `/quality` |
| Contact | `/contact` | `/contact` |
| Menu | The sheet | Any other page, and while the sheet is open |

## 2. The bar

```text
        page content
                                   [WhatsApp]
                                   [To top]
   ╭──────────────────────────────────────╮
   │  Home   Products  Quality  Contact  Menu │
   ╰──────────────────────────────────────╯
        safe area of the phone
```

| Property | Value |
| --- | --- |
| Shown | Below 1024px. From 1024 to 1279px the header keeps its menu button, and from 1280px the full menu shows |
| Header below 1024px | Logo, voice button and theme switch only. Its menu button goes, so there are never two |
| Position | Floating, 12px from the sides, 12px above the safe area |
| Size | 64px high, at most 28rem wide, centred on tablets |
| Shape | 20px corners. Not a full pill, so it sits closer to the logo's own curve |
| Surface | Page colour at 88% with a soft blur. Solid where blur or transparency is switched off |
| Edge | One thin line and one soft shadow tinted navy. This is the only shadow on the site |
| Items | Lucide icon at 22px with a 12px label under it. Labels always show |
| Touch area | At least 44 by 48px each |

### What makes it ours

The active item sits in a small **capsule**, the same shape as the pointer on a computer. When you change page, the capsule slides to the new item, and its two halves close as it lands, in 280ms. With reduced motion it moves without sliding.

The active item also has a filled icon, bolder text and `aria-current="page"`, so colour is never the only sign.

### Behaviour

- It stays put while scrolling. Bars that hide and return make people hunt for them.
- On the homepage it fades in as the hero film ends, or as soon as someone scrolls up. The film is the one moment that deserves the whole screen.
- It hides while the on-screen keyboard is open, so it never covers a form field.
- It hides behind the sheet, the preloader and any dialog.
- The page gets extra space at the bottom, so the footer's last line is never covered.
- WhatsApp stays directly above the to-top button, and both move up by the height of the bar. It is hidden on Contact, which has its own WhatsApp link, and while someone types, because it would cover the form.
- It works before JavaScript arrives. The first four items are normal links, and Menu links to the footer's full list of pages.

## 3. The menu sheet

Tapping Menu raises a sheet from the bottom. It covers the screen up to 24px below the top, so the page behind still shows where you were.

```text
   Menu                                   [Close]
   ────────────────────────────────────────────
   Search products by name or CAS number
   ────────────────────────────────────────────
   About                                     +
   Manufacturing                             +
   Products                                  -
       All products
       The five categories
   Quality                                   +
   R&D
   Sustainability & CSR                      +
   ────────────────────────────────────────────
   [ Request a quote ]     [ Request documents ]
   ────────────────────────────────────────────
   Phone   Email   WhatsApp
   Theme: light, dark or same as device
   Add to home screen
```

- Groups and links come from [navigation.ts](../src/config/navigation.ts), so the menu and header can never disagree.
- One group is open at a time. The group of the current page is open at the start.
- Closes with the button, a tap outside, the Escape key, the phone's back button, or a pull downwards from the top edge. The pull is an extra, never the only way.
- Contact lines appear only when the real details are in [site.ts](../src/config/site.ts). The sample ones stay marked while the site is a draft.
- "Add to home screen" appears only when it can work. See [pwa-guidelines.md](pwa-guidelines.md).

It reuses the native `<dialog>` the header already has. The browser then traps keyboard focus, closes on Escape and hides the page from screen readers without extra code.

### Motion

| Step | Movement | Time |
| --- | --- | --- |
| Open | Sheet rises, page behind dims | 360ms |
| Groups | Follow the sheet in one movement, not one by one | None |
| Expand a group | Height opens, plus turns into minus | 240ms |
| Close | Sheet falls | 240ms |
| Reduced motion | Appears and disappears at once | 0 |

## 4. Checks before release

- 320, 360, 390, 430, 768 and 1023px wide, in both themes, upright and sideways.
- Sideways on a phone, the bar drops its labels to 56px high, because height is scarce. Icons keep their names for screen readers.
- iPhone with and without a home bar, and Android with button and gesture navigation. These need real phones.
- Text enlarged to 200%.
- Keyboard and screen reader through the bar, into the sheet and back to the Menu button.
- No overlap with the footer, WhatsApp, to-top, form buttons or the consent notice.

## 5. References looked at

- [Tab bar patterns, Mobbin](https://mobbin.com/glossary/tab-bar.md)
- [React mobile navigation components, 21st.dev](https://21st.dev/blog/react-mobile-navigation-components)

What we took: labels under icons, 44px touch areas, room for the safe area. What we left: oversized centre buttons and icons without labels.
