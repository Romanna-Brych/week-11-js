import axios from 'axios';

const url = 'https://pixabay.com/api/';

const API_KEY = '52315817-6546dbd007993710b423406a2';

const listEl = document.querySelector('.list');

axios(url, {
  params: {
    key: API_KEY,
    q: 'cat',
  },
})
  .then(response => {
    console.log(response);
    listEl.insertAdjacentHTML('beforeend', createMarckup(response.data.hits));
  })
  .catch(error => console.log(error));

function createMarckup(arr) {
  return arr
    .map(
      ({ previewURL, tags }) => `
  <li>
  <img src="${previewURL}" alt="${tags}" width="300"/>
  </li>`
    )
    .join('');
}

// const instance=axios.create(url)
