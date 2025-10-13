import {entradasData} from '../../data/index.js'

	function compra(titulo, precio) {
alert(`
¡Compra Éxitosa!
Entrada: ${titulo}
Costo: $${precio}
Disfruta del festival.`)
	}

export default function Entradas() {


	const content = document.getElementById('entradasData')

	entradasData.forEach(item => {
		const {titulo, precio} = item
		const items = document.createElement('div')
		items.classList.add(
			"entrada-content", 
			"d-flex", 
			"flex-column", 
			"align-items-center", 
			"justify-content-center")

		items.innerHTML = `
			<h5 class="entrada-nombre">${titulo}</h5>
			<span class="entrada-precio">$${precio}</span>
			<button class="boton boton-primario boton-entrada">Comprar</button>
		`
		const boton = items.querySelector('.boton-entrada');
	    boton.addEventListener("click", (e) => {
      		e.preventDefault();
	      	compra(titulo, precio);
	    });

		content.appendChild(items)
	})
}