// Clear form before unload
window.onbeforeunload = () => {
  for (const form of document.getElementsByTagName("form")) {
    form.reset();
  }
};

// Form kontak: buka aplikasi email dengan pesan terisi
document.getElementById('form-kontak').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = this, body = 'Nama: ' + f.name.value + '\nEmail: ' + f.email.value + '\n\n' + f.message.value;
  location.href = 'mailto:syntherraa@gmail.com?subject=' + encodeURIComponent(f.subject.value) + '&body=' + encodeURIComponent(body);
});
