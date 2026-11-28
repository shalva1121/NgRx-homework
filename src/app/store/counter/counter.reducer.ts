import { createFeature, createReducer, on } from '@ngrx/store';
import * as CounterActions from './counter.actions';

export interface CounterState {
  value: number;
}

export const initialCounterState: CounterState = {
  value: 0,
};

export const counterFeature = createFeature({
  name: 'counter',
  reducer: createReducer(
    initialCounterState,
    on(CounterActions.increment, (state) => ({ ...state, value: state.value + 1 })),
    on(CounterActions.decrement, (state) => ({ ...state, value: state.value - 1 })),
    on(CounterActions.reset, () => initialCounterState),
  ),
});

// Auto-generated selector for `value` is exposed as `selectValue`
export const { selectValue: selectCounterValue } = counterFeature;
