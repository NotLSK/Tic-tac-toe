import { Field } from '../../Field/Field';
import { Information } from '../../Information/Information';
import { connect } from 'react-redux';

import { Component } from 'react';

export class GameLayoutContainer extends Component {

	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className="flex flex-col justify-center items-center">
				<h1 className="text-4xl py-3">Крестики-нолики</h1>
				<Information
				/>
				<Field
					onClick={this.props.onClick}
				/>
				{this.props.isGameOver ? <button className={"text-2xl px-10 py-5 border border-[#08ffbd] text-[#08ffbd] bg-transparent rounded-full cursor-pointer transition-all duration-350 hover:text-black hover:bg-[#08ffbd]"} onClick={this.props.onRestart}> Начать заново</button> : null}
			</div>
		)
	}

}

const mapStateToProps = (state) => ({
	isGameOver: state.isGameOver,
})

export const GameLayout = connect(mapStateToProps)(GameLayoutContainer); 
