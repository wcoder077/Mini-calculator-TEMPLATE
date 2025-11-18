let input = document.querySelector('.inn')

let current = ''

function getValue(btn) {
	current += btn.value
	input.value = current
}

function getAction(btn) {
	const val = btn.value

	if (val === '=') {
		try {
			input.value = eval(current)
			current = input.value
		} catch (e) {
			input.value = 'Error'
			current = ''
		}
	} else {
		current += val
		input.value = current
	}
}

function clearInput() {
	input.value = ''
	current = ''
}
function clearInput2() {
	input.value = input.value.slice(0, -1)
	current = current.slice(0, -1)
}
