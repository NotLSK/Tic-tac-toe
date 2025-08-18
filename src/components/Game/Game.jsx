import { GameLayout } from "./GameLayout/GameLayout";

import { checkWinner } from "../../utils"
import { useDispatch, useSelector } from "react-redux";
import { selectCurrentPlayer, selectField, selectIsGameOver } from '../../selectors'
import { RESET_GAME, setCurrentPlayer, setField, setDraw, setGameOver } from '../../actions';

export const Game = () => {

	const currentPlayer = useSelector(selectCurrentPlayer);
	const field = useSelector(selectField);
	const isGameOver = useSelector(selectIsGameOver);
	const dispatch = useDispatch();

	const handleReset = () => {
		dispatch(RESET_GAME);
	}

	const handleClick = (id, value) => {
		if (isGameOver) return null;

		const actualField = field.map(item => {
			return item.id === id && item.value === '' ? { ...item, value } : item
		})

		dispatch(setField(actualField));

		const result = checkWinner(actualField);
		switch (result) {
			case 'X':
			case 'O':
				dispatch(setGameOver(true));
				break;
			case 'draw':
				dispatch(setGameOver(true));
				dispatch(setDraw(true));
				break;
			default:
				dispatch(setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X'));
		}
	}

	return (
		<GameLayout
			onClick={handleClick}
			onRestart={handleReset}
		/>
	)
}
