(() => {
  const grid = document.getElementById('certGrid');
  const empty = document.getElementById('certEmpty');
  const entries = Object.entries(certifications);
  empty.hidden = entries.length > 0;
  entries.forEach(([id, cert]) => {
    const article = document.createElement('article');
    article.className = 'cert-card';
    const link = document.createElement('a');
    link.href = `certification.html?id=${encodeURIComponent(id)}`;
    const image = document.createElement('img');
    image.src = cert.image;
    image.alt = cert.alt || cert.name;
    image.loading = 'lazy';
    const content = document.createElement('div');
    const title = document.createElement('h2');
    title.textContent = cert.name;
    const meta = document.createElement('p');
    meta.textContent = `${cert.issuer} · ${cert.date}`;
    const summary = document.createElement('p');
    summary.textContent = cert.summary || '';
    const action = document.createElement('span');
    action.textContent = 'Read my certification journey →';
    content.append(title, meta, summary, action);
    link.append(image, content);
    article.append(link);
    grid.append(article);
  });
})();
