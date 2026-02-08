// Функция бросания кубика
function rollDice() {
	const dice = Math.floor(Math.random() * 6 + 1) // Генерируем число от 1 до 6
	alert(`Вы выбросили ${dice}`)
}

// Обработчик кликов по карте
document.addEventListener('click', function (event) {
	if (event.target.hasAttribute('data-place')) {
		let placeId = event.target.getAttribute('data-place')
		showPlaceDescription(placeId)
	}
})

// Показываем описание места
function showPlaceDescription(id) {
	document.querySelector('#description').innerHTML = `
          <h2>Описание места №${id}</h2>
          <p>Здесь должно быть описание выбранного места...</p>
      `
}
