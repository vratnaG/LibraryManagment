import axios from 'axios';
import { apiCallRequest, apiCallSuccess, apiCallFailure } from '../redux/reducers/apiActions';

const apiCall = ({ url, method = 'GET', data = null, headers = {} }) => {
    console.log('here call')
    return async dispatch => {
        dispatch(apiCallRequest());

        try {
            const response = await axios({
                url,
                method,
                data,
                headers,
            });

            dispatch(apiCallSuccess(response.data));
            return response.data;
        } catch (error) {
            const errorMessage = error.response?.data || error.message;
            dispatch(apiCallFailure(errorMessage));
            throw errorMessage;
        }
    };
};

export default apiCall;
