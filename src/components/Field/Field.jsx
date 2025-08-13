import styles from './Field.module.scss'

import { valueCheck } from '../../utils';
import { store } from '../../store';

export const Field = ({ onClick }) => {

	const { field, currentPlayer, isGameOver } = store.getState()

	return (
		<div className={styles.board}>
			{field.map((item) => {
				return <div
					key={item.id}
					className={`${styles.cell} ${valueCheck(item.value, styles)}`}
					onClick={item.value === '' && !isGameOver ? () => onClick(item.id, currentPlayer) : null}
				>
					{item.value}
				</div>
			})
			}
		</div>
	)
}
