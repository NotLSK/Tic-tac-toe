import { GameLayout } from "./GameLayout/GameLayout";

import { checkWinner } from "../../utils"
import { store } from '../../store';
import { useEffect, useState } from "react";

export const Game = () => {

	const { field, isGameOver, currentPlayer } = store.getState();
	const [_, setReferesh] = useState(0);

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setReferesh(prev => prev + 1);
		})

		return unsubscribe
	}, [])

	const handleReset = () => {
		store.dispatch({ type: 'RESET_GAME' });
	}

	const handleClick = (id, value) => {
		if (isGameOver) return null;

		const actualField = field.map(item => {
			return item.id === id && item.value === '' ? { ...item, value } : item
		})

		store.dispatch({ type: 'SET_FIELD', payload: actualField });

		const result = checkWinner(actualField);
		switch (result) {
			case 'X':
			case 'O':
				store.dispatch({ type: 'SET_GAME_OVER', payload: true });
				break;
			case 'draw':
				store.dispatch({ type: 'SET_GAME_OVER', payload: true });
				store.dispatch({ type: 'SET_DRAW', payload: true });
				break;
			default:
				store.dispatch({ type: 'SET_CURRENT_PLAYER', payload: currentPlayer === 'X' ? 'O' : 'X' });
		}
	}

	return (
		<GameLayout
			onClick={handleClick}
			onRestart={handleReset}
		/>
	)
}
