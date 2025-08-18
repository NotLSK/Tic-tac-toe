import styles from './Information.module.scss'

import { valueCheck } from '../../utils'
import { selectCurrentPlayer, selectIsDraw, selectIsGameOver } from '../../selectors'
import { useSelector } from 'react-redux'

export const Information = () => {

	const currentPlayer = useSelector(selectCurrentPlayer);
	const isDraw = useSelector(selectIsDraw);
	const isGameOver = useSelector(selectIsGameOver);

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
