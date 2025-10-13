import {horarioData} from '../../data/index.js'

function Horarios() {
	const content = document.getElementById('horarioData')

	horarioData.forEach(item => {
		const items = document.createElement('tr')

		items.innerHTML = `
			<td>${item.escenario}</td>
			<td>${item.horario} pm</td
		`

		content.appendChild(items)
	})

}

export default Horarios