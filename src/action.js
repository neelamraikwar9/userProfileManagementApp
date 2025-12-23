export const ADD_PROFILE = "profile/added";
export const REMOVE_PROFILE = "profile/removed";

export const addProfile = (profileData) => ({
    type: ADD_PROFILE,
    payload: profileData
});


export const removeProfile = (profileId) => ({
    type: REMOVE_PROFILE,
    payload: profileId
});