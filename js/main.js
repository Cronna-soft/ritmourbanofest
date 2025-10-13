import Contador from './modules/Contador.js'
import Artistas from './modules/Artistas.js'
import Horarios from './modules/Horarios.js'
import Entradas from './modules/Entradas.js'
import Sponsors from './modules/Sponsors.js'

window.addEventListener('load', () => {

	// Función de cuenta regresiva
	Contador();

	// Listado y animacion hover de artistas
	Artistas()

	// Listado horario de artistas
	Horarios()

	// Entradas del evento con alert() como interacción de compra
	Entradas()

	// Logo de los patrocinadores/colaboradores del evento
	Sponsors()

	document.getElementById('year').textContent = new Date().getFullYear()

});