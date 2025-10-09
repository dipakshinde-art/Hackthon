import * as types from "./hackthon.type";
import { saveLocalData, getLocalData } from "../util/localstorage";
const initialState = {
  isLoading: false,
  isError: false,
  isAuth: true, // false
  user: [],
  claims: [],
  newClaim: {
    userName: "",
    dateOfClaim: "",
    email: "",
    files: [],
  },
};

export const Hackthon = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case types.LOGIN_SUCCESS: {
      saveLocalData("token", payload.access_token);
      return {
        ...state,
        isLoading: false,
        isError: false,
        isAuth: true,
        user: payload,
      };
    }
    case types.GET_CLAIM_REQUEST: {
      return {
        ...state,
        isLoading: true,
        isError: false,
      };
    }
    case types.GET_CLAIM_SUCCESS: {
      return {
        ...state,
        isLoading: false,
        isError: false,
        claims: payload,
      };
    }
    case types.GET_CLAIM_FAILURE: {
      return {
        ...state,
        isLoading: false,
        isError: true,
      };
    }

    case types.ADD_CLAIM_FILE_SUCCESS: {
      return {
        ...state,
        isLoading: false,
        isError: false,
        newClaim: {
          ...state.newClaim,
          files: [...state.newClaim.files, payload],
        },
      };
    }
    case types.REMOVE_CLAIM_FILE_SUCCESS: {
      return {
        ...state,
        isLoading: false,
        isError: false,
        newClaim: {
          ...state.newClaim,
          files: state.newClaim.files.filter((file) => file.id !== payload),
        },
      };
    }

    default: {
      return state;
    }
  }
};
