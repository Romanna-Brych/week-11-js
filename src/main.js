import axios from 'axios';

const listEl = document.querySelector('.todo-list');
const url = 'https://jsonplaceholder.typicode.com/todos';

axios('https://jsonplaceholder.typicode.com/todos', {
  params: {
    _limit: 5,
    _page: 3,
  },
})
  .then(response => console.log(response))
  .catch(error => console.log(error));

// fetch(url)
//   .then(response => {
//     if (!response.ok) {
//       throw new Error('Ops');
//     }

//     return response.json();
//   })
//   .then(data => {
//     console.log(data);
//     listEl.insertAdjacentHTML('beforeend', createMarckup(data));
//   })
//   .catch(error => {
//     console.log(error);
//   });

// axios(url)
//   .then(res => {
//     console.log(res);
//     listEl.insertAdjacentHTML('beforeend', createMarckup(res.data));
//   })
//   .catch(error => {
//     console.log(error);
//   });

// function createMarckup(arr) {
//   return arr
//     .map(
//       ({ title, completed }) => `
//   <li>
//   <input type="checkbox" ${completed && 'checked'}/>
//   <p>${title}</p>
//   </li>`
//     )
//     .join('');
// }

// function fetchData(url) {
//   return axios(url);
// }

// fetchData(url)
//   .then(res => {
//     console.log(res.data);
//   })
//   .catch(error => {
//     console.log(error);
//   });
