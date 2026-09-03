const API_URL = 'https://apibox.vercel.app/1gb3WtHJatGSQNdtdCM0vdJKs6cll0iu/personajes'; 

const form = document.getElementById('character-form');
const inputId = document.getElementById('character-id');
const inputName = document.getElementById('name');
const inputImage = document.getElementById('image');
const inputRace = document.getElementById('race');
const inputGender = document.getElementById('gender');
const container = document.getElementById('characters-container');
const totalCount = document.getElementById('total-count');

async function getCharacters() {
  try {
    const res = await fetch(API_URL);
    const characters = await res.json();
    totalCount.textContent = characters.length; // Actualiza el número global de personajes
    renderCharacters(characters);
  } catch (err) {
    console.error('Error al obtener datos:', err);
  }
}

function renderCharacters(characters) {
  container.innerHTML = '';
  characters.forEach(char => {
    const item = document.createElement('div');
    item.className = 'character-item';
    item.innerHTML = `
      <div class="char-info">
        <img src="${char.image}" alt="${char.name}">
        <div>
          <h3>${char.name}</h3>
          <div class="tags">
            <span class="badge">${char.race}</span>
            ${char.gender ? `<span class="badge" style="background:#fce7f3; color:#db2777">${char.gender}</span>` : ''}
          </div>
        </div>
      </div>
      <div>
        <button class="btn-edit" onclick="setupEdit('${char._id || char.id}', '${char.name}', '${char.image}', '${char.race}', '${char.gender || ''}')">✏️ Editar</button>
        <button class="btn-delete" onclick="deleteCharacter('${char._id || char.id}')">🗑️ Eliminar</button>
      </div>
    `;
    container.appendChild(item);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = inputId.value;
  const payload = {
    name: inputName.value,
    image: inputImage.value,
    race: inputRace.value,
    gender: inputGender.value
  };

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  form.reset();
  inputId.value = '';
  getCharacters();
});

function setupEdit(id, name, image, race, gender) {
  inputId.value = id;
  inputName.value = name;
  inputImage.value = image;
  inputRace.value = race;
  inputGender.value = gender;
}

async function deleteCharacter(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    getCharacters(); 
  } catch (error) {
    console.error('Error al eliminar personaje:', error);
  }
}

getCharacters();