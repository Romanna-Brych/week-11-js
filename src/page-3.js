import axios from 'axios';

/**
 * https://thecatapi.com/
 *
 * 1) Створити сторінку яка при завантаженні робить запит на бекенд і оримує
 *  всі доступні breeds. https://api.thecatapi.com/v1/breeds
 *
 * 2) В інтерфейсі є форма пошуку з прив'язаним datalist з завантаженими breeds.
 *
 * 3) Користувач в формі вводить або обирає необхідний breed і при сабміті форми
 *  виконується GET запит за зображенням.
 *
 * 4) Після запиту під формою відображається картка з зображенням.
 *
 * 5) Під час запиту під формую відображається loader
 */

const url = 'https://api.thecatapi.com/v1/breeds';

const formEl = document.querySelector('#search-form');
const inputEl = document.querySelector('#breed-input');
const breedsListEl = document.querySelector('#breeds-list');
const loaderEl = document.querySelector('#loader');
const catCardEl = document.querySelector('#cat-card');

formEl.addEventListener('submit', handleSubmit);

fetchBreeds();

function fetchBreeds() {
  axios(url)
    .then(response => {
      breedsListEl.insertAdjacentHTML(
        'beforeend',
        createDataListOptions(response.data)
      );
    })
    .catch(error => {
      console.log(error);
    });
}

function createDataListOptions(arr) {
  return arr
    .map(
      ({ name, id }) => `
  <option value="${name}" data-id="${id}"></option>
    `
    )
    .join('');
}

function handleSubmit(event) {
  event.preventDefault();
  const breedValue = inputEl.value;
  const selectedBreed = [...breedsListEl.options].find(
    cat => cat.value.toLowerCase() === breedValue.toLowerCase().trim()
  );

  if (!selectedBreed) {
    alert('Немає такої породи');
    return;
  }

  loaderEl.classList.remove('hidden');

  const breedId = selectedBreed.dataset.id;
  console.log(breedId);

  axios(
    `https://api.thecatapi.com/v1/images/search?limit=10&breed_ids=${breedId}`
  )
    .then(response => {
      console.log(response);
      if (response.data.length > 0) {
        const cardUrl = response.data[0].url;
        catCardEl.innerHTML = `
          <div class="card">
                        <img src="${cardUrl}" alt="${breedValue}" class="card-img"/>
                        <div class="card-body">
                            <h3 class="card-title">${breedValue}</h3>
                        </div>
                    </div>
          `;
      } else {
        catCardEl.innerHTML = `
                    <p class="error-text">Зображення не знайдено</p>
                `;
      }
    })
    .catch(error => {
      console.log(error);
    })
    .finally(() => {
      loaderEl.classList.add('hidden');
      event.target.reset();
    });
}
