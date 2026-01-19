//htmlFetcher.js
function includeHTML(src, placeholderId) {
      fetch(src)
        .then(res => {
          if (!res.ok) throw new Error(`Failed to fetch ${src}`);
          return res.text();
        })
        .then(html => {
          document.getElementById(placeholderId).innerHTML = html;
        })
        .catch(console.error);
    }

    // call it for each fragment
    document.addEventListener('DOMContentLoaded', () => {
      includeHTML('footer.html','footer-placeholder');
      includeHTML('navbar.html','navbar-placeholder');
    });