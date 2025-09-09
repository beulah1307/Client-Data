document.getElementById('clientForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const course = document.getElementById('course').value;

  if (!name || !email || !course) {
    alert('Please fill out all fields.');
    return;
  }

  const row = document.createElement('tr');
  row.innerHTML = `<td>${name}</td><td>${email}</td>`;

  if (course === 'HTML') {
    document.querySelector('#htmlTable tbody').appendChild(row);
  } else if (course === 'CSS') {
    document.querySelector('#cssTable tbody').appendChild(row);
  } else if (course === 'JavaScript') {
    document.querySelector('#jsTable tbody').appendChild(row);
  }
  else if (course === 'Data Analytics') {
    document.querySelector('#daTable tbody').appendChild(row);
  }
  else if (course === 'Python') {
    document.querySelector('#pyTable tbody').appendChild(row);
  }
   else if (course === 'Data science') {
    document.querySelector('#dsTable tbody').appendChild(row);
  }
   else if (course === 'Full stack') {
    document.querySelector('#fsTable tbody').appendChild(row);
  }



  // Clear the form
  document.getElementById('clientForm').reset();
});
