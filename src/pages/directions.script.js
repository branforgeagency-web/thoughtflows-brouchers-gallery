
    // Smart URL branch anchor handler
    window.addEventListener('DOMContentLoaded', () => {
      const urlParams = new URLSearchParams(window.location.search);
      const branchParam = urlParams.get('branch');
      if (branchParam) {
        const target = document.getElementById(branchParam.toLowerCase());
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          target.classList.add('ring-2', 'ring-brand-teal');
        }
      }
    });
  

    // In-page section links: scroll instead of changing the router hash.
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      a.addEventListener('click', function (e) {
        var el = document.getElementById(href.slice(1));
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
