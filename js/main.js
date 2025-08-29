const btnHouse = document.querySelector('#btn-house');
const houseContainer = document.querySelector('#houseContainer');
const url = 'https://anapioficeandfire.com/api/houses';

btnHouse.addEventListener('click', () => {
  houseContainer.innerHTML = '';
  // Llamado a API
  fetch(url)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      console.log(data);

      data.forEach((house) => {
        houseContainer.innerHTML += `
        <div class="house bg-white rounded-lg shadow-md p-6 mb-4 border border-gray-200 w-[400px] hover:bg-amber-100 cursor-pointer">
        <h2 class="text-xl font-bold text-gray-800 mb-2">${house.name}</h2>
        <p class="text-gray-600"><strong>Región:</strong> ${house.region}</p>
        <p class="text-gray-600"><strong>Armas:</strong> ${house.coatOfArms}</p>
      </div>
        `;
      });
    })
    .catch((err) => console.error(err));
});
