// src/redux/reducers/apiActions.js
export const API_CALL_REQUEST = 'API_CALL_REQUEST';
export const API_CALL_SUCCESS = 'API_CALL_SUCCESS';
export const API_CALL_FAILURE = 'API_CALL_FAILURE';

export const apiCallRequest = () => ({
    type: API_CALL_REQUEST,
});

export const apiCallSuccess = (data) => ({
    type: API_CALL_SUCCESS,
    payload: data,
});

export const apiCallFailure = (error) => ({
    type: API_CALL_FAILURE,
    payload: error,
});
