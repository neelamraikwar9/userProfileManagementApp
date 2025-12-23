import {ADD_PROFILE, REMOVE_PROFILE} from './action.js';

const initialState = {profile: []};

const profileReducer = (state = initialState, action) => {
    switch(action.type){
        case ADD_PROFILE:
            return {...state, profile: [...state.profile, action.payload]};
        case REMOVE_PROFILE: 
        const idToRemove = String(action.payload);
            return {...state, profile: state.profile.filter((pro) => pro.profileId !== idToRemove)}; 

        default:
            return state
    }
}

export default profileReducer; 