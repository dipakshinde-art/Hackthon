import * as types from "./hackthon.type";
import { saveLocalData, getLocalData } from "../util/localstorage";
const initialState = {
  tasks: [],
  isLoading: false,
  isError: false,
};

export const Hackthon = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case types.GET_TASK_REQUEST: {
      return {
        ...state,
        isLoading: true,
        isError: false,
      };
    }
    case types.GET_TASK_SUCCESS: {
      return {
        ...state,
        isLoading: false,
        isError: false,
        tasks: payload,
      };
    }
    case types.GET_TASK_FAILURE: {
      return {
        ...state,
        isLoading: false,
        isError: true,
      };
    }

    case types.LOGIN_SUCCESS: {
      saveLocalData("token", payload);
      return {
        ...state,
        isLoading: false,
        isError: false,
        isAuth: true,
      };
    }

    default: {
      return state;
    }
  }
};
