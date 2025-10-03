import * as types from "./hackthon.type";
import axios from "axios";


// GET_TASK_REQUEST
export const getTaskData = () => (dispatch) => {
  dispatch({ type: types.GET_TASK_REQUEST });

  return axios
    .get("http://localhost:5000/tasks") // fast 
    .then((response) => {
      dispatch({ type: types.GET_TASK_SUCCESS, payload: response.data });
    })
    .catch((error) => {
      dispatch({ type: types.GET_TASK_FAILURE, payload: error });
    });
};


export const addSubTask = (id, payload) => (dispatch) => {
  dispatch({ type: types.ADD_TASK_REQUEST });

  return axios
    .patch(`http://localhost:5000/tasks/${id}`, payload)
    .then((response) => {
      dispatch({ type: types.ADD_TASK_SUCCESS, payload: response.data });
    })
    .catch((error) => {
      dispatch({ type: types.ADD_TASK_FAILURE, payload: error });
    });
};



export const loginUser = (params) => (dispatch) => {
  //console.log("login user auth",params);
  dispatch({ type: types.LOGIN_REQUEST });
  return axios
    .post("https://masai-api-mocker.herokuapp.com/auth/login", params)
    .then((res) => {
      /*console.log("login user auth",res.data);*/
      dispatch({ type: types.LOGIN_SUCCESS, payload: res.data.token });
      return types.LOGIN_SUCCESS;
    })
    .catch((err) => {
      dispatch({ type: types.LOGIN_FAILURE, payload: err });
      return types.LOGIN_FAILURE;
    });
};