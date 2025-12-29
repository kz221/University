fetch('header.json')
  .then(res => res.json())
  .then(data => {
    const header = document.createElement('header');
    header.className = 'header';

    header.innerHTML = `
      <div class="header-content">
        <img src="university-logo.png" class="logo mirror-left" alt="logo">

        <div class="header-text">
          <h1>${data.university}</h1>
          <h2>${data.faculty}</h2>
          <h3>${data.department}</h3>
        </div>

        <img src="university-logo.png" class="logo mirror-right" alt="logo">
      </div>
    `;

    document.body.prepend(header);
  })
  .catch(err => console.error(err));
