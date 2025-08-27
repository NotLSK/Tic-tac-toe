import { WIN_PATTERNS } from './constants'

export const valueCheck = (value) => {
	return value !== '' ? (value === 'X' ? "text-[#0ab700]" : "text-[#ff1b1b]") : null
}

export const checkWinner = (actualField) => {
	for (const win of WIN_PATTERNS) {
		let res = [];
		for (const item of actualField) {

			if (win.includes(item.id)) {
				res.push(item.value)
			}
		}

		if (res.every(item => item === 'X')) return 'X'
		if (res.every(item => item === 'O')) return 'O'
	}

	if (actualField.every(item => item.value !== '')) return 'draw'


	return false
}
