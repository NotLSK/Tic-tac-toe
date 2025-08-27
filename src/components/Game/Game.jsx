import { connect } from "react-redux";
import { Component } from "react";

import { GameLayout } from "./GameLayout/GameLayout";

import { checkWinner } from "../../utils"
import { RESET_GAME, setCurrentPlayer, setField, setIsDraw, setIsGameOver } from '../../actions';

export class GameContainer extends Component {

	constructor(props) {
		super(props);
	}

	handleReset = () => {
		this.props.dispatch(RESET_GAME);
	}

	handleClick = (id, value) => {
		if (this.props.isGameOver) return null;

		const actualField = this.props.field.map(item => {
			return item.id === id && item.value === '' ? { ...item, value } : item
		})

		this.props.dispatch(setField(actualField));

		const result = checkWinner(actualField);
		switch (result) {
			case 'X':
			case 'O':
				this.props.dispatch(setIsGameOver(true));
				break;
			case 'draw':
				this.props.dispatch(setIsGameOver(true));
				this.props.dispatch(setIsDraw(true));
				break;
			default:
				this.props.dispatch(setCurrentPlayer(this.props.currentPlayer === 'X' ? 'O' : 'X'));
		}
	}

	render() {
		return (
			<GameLayout
				onClick={this.handleClick}
				onRestart={this.handleReset}
			/>
		)
	}
}

const mapStateToProps = (state) => ({
	currentPlayer: state.currentPlayer,
	field: state.field,
	isGameOver: state.isGameOver,
})

export const Game = connect(mapStateToProps)(GameContainer);
