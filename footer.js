fetch('footer.json')
  .then(res => res.json())
  .then(data => {
    const footer = document.createElement('footer');
    footer.innerHTML = `
      <p>${data.address}</p>
      <p>${data.contact}</p>
      <p>${data.copyright}</p>
    `;
    document.body.appendChild(footer);
  })
  .catch(err => console.error(err));
