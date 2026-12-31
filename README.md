# suromi-kiu.github.io
## Adding certifications

Put certificate images in `images/certificates/` (the folder is included).
Edit `files/certifications.js` and add a unique key for each certificate:

```javascript
const certifications = {
  google: {
    name: 'Google Cybersecurity Certificate',
    issuer: 'Google',
    date: 'December 2026',
    image: 'images/certificates/google-cybersecurity.png',
    alt: 'Google Cybersecurity Certificate',
    summary: 'My experience completing the program.',
    sections: [
      ['Why I chose it', 'Your explanation.'],
      ['How I prepared', 'Your explanation.'],
      ['What I learned', 'Your explanation.']
    ],
    verification: '', // Optional HTTPS credential link
    code_certification: 'YOUR-VERIFICATION-CODE' // Optional verification code
  }
};
```
For another certification, put a comma after the closing `}` of the previous
entry and add a new unique key. The gallery and detail page update automatically.
The example above is documentation only, not an earned credential.

## Adding your CV

1. Put your public PDF at `files/cv.pdf`.
2. Open `files/cv.js` and change `cvAvailable` from `false` to `true`.
3. Upload both changes to GitHub Pages.

The CV section shows a placeholder until you enable it, then offers view and download links. Only upload information you want publicly visible.
