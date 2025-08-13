import PropTypes from 'prop-types';

import { store } from '../../../store';

import styles from './GameLayout.module.scss';
import { Field } from '../../Field/Field';
import { Information } from '../../Information/Information';

export const GameLayout = ({ onClick, onRestart }) => {

	const { isGameOver } = store.getState()

	return (
		<div className={styles.container}>
			<h1>Крестики-нолики</h1>
			<Information
			/>
			<Field
				onClick={onClick}
			/>
			{isGameOver ? <button className={`${styles.button} ${styles.restart}`} onClick={onRestart}> Начать заново</button> : null}
		</div>
	)
}

GameLayout.propTypes = {
	onClick: PropTypes.func,
	onRestart: PropTypes.func,
}
