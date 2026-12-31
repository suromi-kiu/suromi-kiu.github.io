// Change to true after uploading files/cv.pdf.
const cvAvailable = true;
if (cvAvailable) {
  document.getElementById('cvNote').textContent = 'View or download my latest CV below.';
  document.getElementById('cvActions').hidden = false;
}
