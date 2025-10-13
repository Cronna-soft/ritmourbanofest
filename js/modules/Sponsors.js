import {sponsorsData} from '../../data/index.js'

function Sponsors() {
	const content = document.getElementById('sponItem')

	sponsorsData.forEach(item => {
		const items = document.createElement('a')
			items.setAttribute("href", `${item.url}`)
			items.setAttribute("target", "_blank")
			items.setAttribute("rel", "noopener noreferrer")
		items.classList.add('sponsor-enlace')

		items.innerHTML = `
			<img src="${item.img}" alt="${item.nombre}">
		`

		content.appendChild(items)
	})

}

export default Sponsors