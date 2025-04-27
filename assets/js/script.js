// darkmode

let toggle = document.getElementById('toggle')
let logo = document.getElementById('logo')

toggle.addEventListener('click', function() {
  document.body.classList.toggle('dark-mode')
  if(document.body.classList.contains('dark-mode')) {
    logo.src = 'assets/images/white-logo.svg'
  } else {
    logo.src = 'assets/images/logo.svg'
  }
})

// ui
let buttonFilter = document.querySelectorAll('.filter-button')
let filter = 'all'
let data = []

function getData() {
  fetch('data.json')
  .then(response => response.json())
  .then(result => {
    data = result
    updateUi(data, filter)
  })
  .catch(error => {
    console.log('error: ' + error)
  })
}

function updateUi() {
  let filteredData = filterData(data, filter)
  let cards = ''
  const container = document.querySelector('.container')
  filteredData.forEach(extension => cards += showCards(extension))
  container.innerHTML = cards
  addRemoveEventListeners();
}

buttonFilter.forEach(btn => {
  btn.addEventListener('click', function() {
    buttonFilter.forEach(btn => btn.classList.remove('active'))

    this.classList.add('active')

    let filterType = this.innerHTML.toLowerCase()
    filter = filterType
    updateUi()
  })
})

function filterData(data, filter) {
  if(filter === 'active') {
    return data.filter(extension => extension.isActive)
  } else if(filter === 'inactive') {
    return data.filter(extension => !extension.isActive)
  } else {
    return data
  }
}

function showCards(extension) {
  return `
  <div class="card">
      <div class="card-content">
          <img src="${extension.logo}" alt="${extension.name}" class="card-logo">
          <div class="card-content-text">
              <h3 class="card-title">${extension.name}</h3>
              <p class="card-description">${extension.description}</p>
          </div>
      </div>

      <div class="card-btn">
          <button class="card-remove">Remove</button>
          <label class="card-switch">
              <input type="checkbox" ${extension.isActive ? 'checked' : ''}>
              <span class="slider round"></span>
          </label>
      </div>
  </div>`;
}

// remove

function addRemoveEventListeners() {
  let removeButtons = document.querySelectorAll('.card-remove');
  removeButtons.forEach(button => {
    button.addEventListener('click', hide);
  });
}

function hide(e) {
  e.target.closest('.card').style.display = 'none';
}

getData()

// function getMovies(keyword) {
//     return fetch('http://www.omdbapi.com/?apikey=7b0a43a4&s=' + keyword)
//         .then(response => response.json())
//         .then(response => response.Search);
// }

// function updateUi(movies) {
//             let cards = ''
//             movies.forEach(m => cards += showCards(m))
//             const movieContainer = document.querySelector('.movie-container')
//             movieContainer.innerHTML = cards
// }

// function showCards(m) {
//     return `<div class="col-md-4 my-3">
//                             <div class="card">
//                                 <img src="${m.Poster}" class="card-img-top">
//                                 <div class="card-body">
//                                 <h5 class="card-title">${m.Title}</h5>
//                                 <h6 class="card-subtitle mb-2 text-muted">${m.Year}</h6>
//                                 <a href="#" class="btn btn-primary modal-detail-button" data-toggle="modal" data-target="#movieDetailModal" data-imdbid="${m.imdbID}">Show Details</a>
//                                 </div>
//                             </div>
//                         </div>`
// }
