# sofinc.org

Website of the Special Ones Foundation, Inc. (SOFI). It is a static site built by
GitHub Pages with Jekyll. There is no server and no database.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `our-work.html` | Our Work |
| `gallery.html` | Gallery |
| `support-us.html` | Support Us |
| `about-us.html` | About Us and the contact form |
| `thank-you.html` | Shown after someone sends a form |
| `contact.html` | Sends old /contact links to the form on About Us |

Shared parts are in `_includes/` (header, footer, newsletter, donate band).
Links used on many pages (GoFundMe, PayPal, email, phone, social) are in `_config.yml`.
Styles are in `assets/css/style.css`. Photos are in `assets/img/`.

## Common changes

- Change text: edit the page file, then commit. The live site updates in about one minute.
- Add a gallery photo: put the file in `assets/img/`, then add one line to the
  `photos:` list at the top of `gallery.html`.
- Change a donate link: edit `gofundme:` or `paypal:` in `_config.yml`.

Blur children's faces before you add a photo.

## Forms

The newsletter and contact forms use Web3Forms (web3forms.com). Each message is
emailed to ask@sofinc.org. The access key is `web3forms_key` in `_config.yml`.

## Preview on your computer

```bash
gem install jekyll
jekyll serve
```

Then open http://localhost:4000.
