import styles from './Field.module.scss'

import { valueCheck } from '../../utils';
import { selectCurrentPlayer, selectField, selectIsGameOver } from '../../selectors'
import { useSelector } from 'react-redux';

export const Field = ({ onClick }) => {

	const currentPlayer = useSelector(selectCurrentPlayer);
	const field = useSelector(selectField);
	const isGameOver = useSelector(selectIsGameOver);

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
