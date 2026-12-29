// Contents list for the long pages (privacy, terms). Built from the page's own headings,
// so the list can never drift from the text. Without JavaScript the page reads as before.
(function () {
  var main = document.querySelector('main[data-toc]');
  if (!main) return;
  var heads = [].slice.call(main.querySelectorAll('h2'));
  if (heads.length < 3) return;

  var details = document.createElement('details');
  details.className = 'toc';
  var summary = document.createElement('summary');
  summary.textContent = 'On this page';
  var list = document.createElement('ol');
  var links = [];

  heads.forEach(function (h) {
    var id = h.id || h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    h.id = id;
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
    links.push(a);
  });
  details.appendChild(summary);
  details.appendChild(list);
  main.parentNode.insertBefore(details, main);

  // wide screens: always open and not collapsible; phones: a closed box that closes again after a tap
  var wide = window.matchMedia('(min-width: 960px)');
  function sync() { details.open = wide.matches; }
  sync();
  if (wide.addEventListener) wide.addEventListener('change', sync); else wide.addListener(sync);
  summary.addEventListener('click', function (e) { if (wide.matches) e.preventDefault(); });
  list.addEventListener('click', function () { if (!wide.matches) details.open = false; });

  // mark the section being read
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); });
        var hit = links[heads.indexOf(en.target)];
        if (hit) hit.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    heads.forEach(function (h) { io.observe(h); });
  }
})();
