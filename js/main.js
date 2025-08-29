const btnHouse = document.querySelector('#btn-house');
const houseContainer = document.querySelector('#houseContainer');
const url = 'https://anapioficeandfire.com/api/houses';

btnHouse.addEventListener('click', () => {
  // Llamado a API
  fetch(url)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      data.forEach((house) => {
        houseContainer.innerHTML += `
        <div class="house bg-white rounded-lg shadow-md p-6 mb-4 border border-gray-200 w-[600px]">
        <h2 class="text-xl font-bold text-gray-800 mb-2">${house.name}</h2>
        <p class="text-gray-600"><strong>Región:</strong> ${house.region}</p>
        <p class="text-gray-600"><strong>Lema:</strong> ${house.words}</p>
      </div>
        `;
      });
    })
    .catch((err) => console.error(err));
});
