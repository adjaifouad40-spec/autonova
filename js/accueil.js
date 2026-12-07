// Accueil : affiche 6 véhicules du catalogue
// (ceux qui ont une vraie photo d'abord, puis les neufs en premier)
const homeGrid = document.getElementById("home-products");
if (homeGrid) {
  const hasPhoto = (v) => Number(Boolean(v.photo || (v.photos && v.photos.length)));
  getAllVehicles().then((list) => {
    const selection = [...list]
      .sort((a, b) => hasPhoto(b) - hasPhoto(a) || Number(b.isNew) - Number(a.isNew))
      .slice(0, 6);
    homeGrid.replaceChildren(...selection.map(renderCarCard));
  });
}
