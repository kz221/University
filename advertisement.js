$(document).ready(function () {
  fetch('advertisement.json')
    .then(res => res.json())
    .then(data => {
      $('#adv').empty();

      data.paragraphs.forEach(function (p, index) {
        $('#adv').append(`
          <p class="adv-paragraph" style="animation-delay:${index * 0.2}s">
            ${p}
          </p>
        `);
      });
    })
    .catch(err => console.error(err));
});
