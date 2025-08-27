// import styles from './Information.module.scss'

import { valueCheck } from '../../utils'
import { connect } from 'react-redux'
import { Component } from 'react'

export class InformationContainer extends Component {

	constructor(props) {
		super(props)
	}

	infoBlock = (text) => {
		return (
			<div className="text-[2rem]">
				{text} <span className={`text-[2.5rem] font-medium ${valueCheck(this.props.currentPlayer)}`}>{this.props.currentPlayer}</span>
			</div >
		)
	}

	render() {
		return (
			<>
				{this.props.isGameOver && this.props.isDraw ? <div className="text-[2rem]">Ничья</div> : null}
				{this.props.isGameOver && !this.props.isDraw ? this.infoBlock('Победа') : null}
				{!this.props.isGameOver ? this.infoBlock('Ход игрока ') : null}
			</>
		)
	}
}

const mapStateToProps = (state) => ({
	currentPlayer: state.currentPlayer,
	isDraw: state.isDraw,
	isGameOver: state.isGameOver,
})

export const Information = connect(mapStateToProps)(InformationContainer);
