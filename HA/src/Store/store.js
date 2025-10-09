import {
  legacy_createStore,
  applyMiddleware,
  compose,
  combineReducers,
} from "redux";

import { thunk } from "redux-thunk";
import { Hackthon } from "./hackthonReducer";
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const rootReducer = combineReducers({
  HA: Hackthon,
});

export const store = legacy_createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(thunk))
);
