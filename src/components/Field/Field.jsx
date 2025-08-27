import { valueCheck } from '../../utils';
import { connect } from 'react-redux';
import { Component } from 'react';

export class FieldContainer extends Component {

	constructor(props) {
		super(props);
	}

	render() {
		return (
			<div className="my-8 w-1/2 h-[400px] grid grid-cols-3 grid-rows-3 border-[15px] border-[#8d8d8d] lg:h-[500px]" >
				{
					this.props.field.map((item) => {
						return <div
							key={item.id}
							className={`w-full h-full text-7xl flex justify-center place-items-center border-2 border-[#8d8d8d] bg-transparent box-border hover:bg-[#273842] lg:text-[6rem] ${valueCheck(item.value)}`}
							onClick={item.value === '' && !this.props.isGameOver ? () => this.props.onClick(item.id, this.props.currentPlayer) : null}
						>
							{item.value}
						</div>
					})
				}
			</div >
		)
	}

}

const mapStateToProps = (state) => ({
	currentPlayer: state.currentPlayer,
	field: state.field,
	isGameOver: state.isGameOver,
})

export const Field = connect(mapStateToProps)(FieldContainer);