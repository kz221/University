fetch('student.json')
  .then(res => res.json())
  .then(students => {
    const table = document.createElement('table');
    table.innerHTML = `
      <tr><th>First Name</th><th>Last Name</th><th>Age</th></tr>
      ${students.map(s => `
        <tr>
          <td>${s.firstName}</td>
          <td>${s.lastName}</td>
          <td>${s.age}</td>
        </tr>
      `).join('')}
    `;
    document.body.appendChild(table);
  });
