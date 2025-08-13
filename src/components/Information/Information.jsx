import styles from './Information.module.scss'

import { valueCheck } from '../../utils'
import { store } from '../../store'

export const Information = () => {

	const { currentPlayer, isDraw, isGameOver } = store.getState();

	const infoBlock = (text) => {
		return (
			<div className={styles.result}>
				{text} <span className={`${valueCheck(currentPlayer, styles)}`}>{currentPlayer}</span>
			</div >
		)
	}

	return (
		<>
			{isGameOver && isDraw ? <div className={styles.result}>Ничья</div> : null}
			{isGameOver && !isDraw ? infoBlock('Победа') : null}
			{!isGameOver ? infoBlock('Ход игрока ') : null}
		</>
	)
}
