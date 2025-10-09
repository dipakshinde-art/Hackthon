import * as types from "./hackthon.type";
import axios from "axios";

// login

export const loginUser = (params) => (dispatch) => {
  dispatch({ type: types.LOGIN_REQUEST });
  return axios
    .post("http://shyams-macbook-pro.local:8000/api/v1/auth/login", params)
    .then((res) => {
      console.log("Res", res);
      dispatch({ type: types.LOGIN_SUCCESS, payload: res.data });
      return types.LOGIN_SUCCESS;
    })
    .catch((err) => {
      dispatch({ type: types.LOGIN_FAILURE, payload: err });
      return types.LOGIN_FAILURE;
    });
};

// GET_TASK_REQUEST
export const getTaskData = () => (dispatch) => {
  dispatch({ type: types.GET_CLAIM_REQUEST });

  return axios
    .get("http://localhost:5000/tasks") // fast
    .then((response) => {
      dispatch({ type: types.GET_CLAIM_SUCCESS, payload: response.data });
    })
    .catch((error) => {
      dispatch({ type: types.GET_CLAIM_FAILURE, payload: error });
    });
};

export const addClaimFile = (data) => (dispatch) => {
  dispatch({ type: types.ADD_CLAIM_FILE_SUCCESS, payload: data });
};

export const removeClaimFile = (payload) => (dispatch) => {
  dispatch({
    type: types.REMOVE_CLAIM_FILE_SUCCESS,
    payload: payload,
  });
};
