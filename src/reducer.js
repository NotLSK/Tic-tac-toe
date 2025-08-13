import { fieldInit } from './constants'

export const initialState = {
    field: fieldInit,
    isGameOver: false,
    isDraw: false,
    currentPlayer: 'X',
};

export const reducer = (state = initialState, { type, payload }) => {

    switch (type) {
        case 'SET_FIELD':
            return {
                ...state,
                field: payload,
            }
        case 'SET_GAME_OVER':
            return {
                ...state,
                isGameOver: payload,
            }
        case 'SET_DRAW':
            return {
                ...state,
                isDraw: payload,
            }
        case 'SET_CURRENT_PLAYER':
            return {
                ...state,
                currentPlayer: payload,
            }
        case 'RESET_GAME':
            return initialState;
        default:
            return state;
    }
}