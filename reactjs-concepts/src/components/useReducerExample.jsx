import { useReducer } from 'react';
import styles from './useReducerExample.module.css';
const initialState = {
  showTextFlag: false,
  toggleTextStylesFlag: false,
};

const CONSTANT = {
  HIDE_TEXT: 'HIDE_TEXT',
  SHOW_TEXT: 'SHOW_TEXT',
  TOGGLE_TEXT_STYLE: 'CHANGE_TEXT_STYLE',
};

function reducer(state, action) {
  switch (action.type) {
    case CONSTANT.HIDE_TEXT:
      return {
        ...state,
        showTextFlag: false,
      };
    case CONSTANT.SHOW_TEXT:
      return {
        ...state,
        showTextFlag: true,
      };
    case CONSTANT.TOGGLE_TEXT_STYLE:
      return {
        ...state,
        toggleTextStylesFlag: !state.toggleTextStylesFlag,
      };
    default:
      return state;
  }
}

export default function useReducerExample() {
  const [state, dispatch] = useReducer(reducer, initialState);
  console.log(state);
  return (
    <div>
      {state?.showTextFlag ? (
        <h3
          className={
            state?.toggleTextStylesFlag ? styles.textV1 : styles.textV2
          }
        >
          Use Reducer Hook Example
        </h3>
      ) : null}

      <button onClick={() => dispatch({ type: CONSTANT.HIDE_TEXT })}>
        Hide Text
      </button>
      <button onClick={() => dispatch({ type: CONSTANT.SHOW_TEXT })}>
        Show Text
      </button>
      <button onClick={() => dispatch({ type: CONSTANT.TOGGLE_TEXT_STYLE })}>
        Toggle Text Style
      </button>
    </div>
  );
}
