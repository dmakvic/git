document.addEventListener("DOMContentLoaded", () => {
  const dugme = document.getElementById("dugmePrikazi");
  const input = document.getElementById("tekstInput");
  const rezultat = document.getElementById("rezultat");

  dugme.addEventListener("click", () => {
    const tekst = input.value;
    rezultat.textContent = "Unijeli ste: " + tekst;
  });
});