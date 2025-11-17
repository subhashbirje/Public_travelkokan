let travelData = {};

fetch('travel_recommendation_api.json')
  .then(response => response.json())
  .then(data => {
    travelData = data;
    console.log("Travel data loaded:", travelData);
  })
  .catch(error => console.error("Error loading travel data:", error));

function search() {
  const input = document.getElementById('searchInput').value.toLowerCase().trim();
  const resultsContainer = document.getElementById('results');
  resultsContainer.innerHTML = '';

  let results = [];

  if (["beach", "beaches"].includes(input)) {
    results = travelData.beaches;
  } else if (["temple", "temples"].includes(input)) {
    results = travelData.temples;
  } else if (["country", "countries"].includes(input)) {
    travelData.countries.forEach(country => {
      results.push(...country.cities);
    });
  }

  if (results.length > 0) {
    results.forEach(item => {
      const card = document.createElement('div');
      card.style.marginBottom = '2rem';
      card.innerHTML = `
        <h3>${item.name}</h3>
        <img src="${item.imageUrl}" alt="${item.name}" style="width:300px; border-radius:8px;">
        <p>${item.description}</p>
      `;
      resultsContainer.appendChild(card);
    });
  } else {
    resultsContainer.innerHTML = '<p>No recommendations found for that keyword.</p>';
  }
}

function clearResults() {
  document.getElementById('searchInput').value = '';
  document.getElementById('results').innerHTML = '';
}