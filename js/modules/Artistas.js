import { artistasData } from '../../data/index.js'

export default function Artistas() {
	const content = document.getElementById('artistasContent');

	artistasData.forEach(item => {
		const items = document.createElement("div")
		items.classList.add("item-artista", "text-capitalize");
		items.setAttribute("data-img1", `${item.image1}`)
		items.setAttribute("data-img2", `${item.image2}`)

		items.innerHTML = `
				<img src="${item.image1}" alt="${item.nombre}" class="artista-image">
				<img src="${item.logotipo}" alt="${item.logo_nombre}" class="artista-logo">
				<h6 class="artista-musica">${item.genero}</h6>
		`;

		content.appendChild(items);
	});

	const artista = document.querySelectorAll('.item-artista');

	artista.forEach(item => {
		const img = item.querySelector('.artista-image')

		// Guardar las imagenes de los artistas
		const img1 = item.dataset.img1
		const img2 = item.dataset.img2

		// Eventos hover 
		item.addEventListener("mouseenter", () => { //Mouse sobre el objeto
			img.src = img2
		}) 
		item.addEventListener("mouseleave", () => { //Mouse fuera del objetos
			img.src = img1
		})
	})
}