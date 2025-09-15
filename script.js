const buscar = () => {
  let termino = document.getElementById("busqueda").value.trim();
  

  const url = `https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(termino)}`;

  axios.get(url)
    .then(res => mostrarResumen(res.data))
    .catch(err => {
      console.log("Error:", err);
      document.getElementById("resultado").innerHTML = "<p>No se encontró información</p>";
    });
};

const mostrarResumen = (data) => {
  let resultado = document.getElementById("resultado");

  

  resultado.innerHTML = `
    <h2>${data.title}</h2>
    <p>${data.extract}</p>
    ${data.thumbnail ? `<img src="${data.thumbnail.source}" alt="${data.title}" style="max-width:200px; border-radius:10px;">` : ""}
    <p><a href="${data.content_urls.desktop.page}" target="_blank">Ver más en Wikipedia</a></p>
  `;
};
