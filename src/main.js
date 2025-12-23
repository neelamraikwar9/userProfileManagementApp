import { createStore } from 'redux';
import profileReducer from './profileReducer'; 
import { addProfile, removeProfile } from './action';

const store= createStore(profileReducer, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__())

store.subscribe(() => {
  console.log(store.getState());

  updateProfileList();
  averageAgeHandler();
})

const profileNumber = document.querySelector("#profileNumber");
const profName = document.querySelector("#profName");
const proAge = document.querySelector("#proAge");
const addProfileBtn = document.querySelector("#addProfileBtn");

const profileNum = document.querySelector("#profileNum");
const removeProfileBtn = document.querySelector("#removeProfileBtn");
const profileList = document.querySelector("#profileList");
const averageAge = document.querySelector("#averageAge");



const handleAddProfile = () => {
  const profNumValue = profileNumber.value; 
  const profNameValue = profName.value; 
  const profAgeValue = proAge.value; 

  if(profNumValue && profNameValue && profAgeValue){
    // store.dispatch({type: "ADD_PROFILE", payload: {profileId: profNumValue, name: profNameValue, age: profAgeValue}});

    store.dispatch(addProfile({
      profileId: profNumValue, 
      name: profNameValue, 
      age: profAgeValue
    }));
  }
}

addProfileBtn.addEventListener("click", handleAddProfile);

const updateProfileList = () => {
  const state = store.getState();
  profileList.innerHTML = state.profile.map((pro) => {
    return `<li>${pro.profileId}. ${pro.name}(${pro.age} years old)</li>`
  }).join("");
}

updateProfileList();

const handleRemoveProfile = () => {
  const profileId = profileNum.value;
  // const profNumValue = profileNumber.value;  
  if(profileId){
    // store.dispatch({type: "REMOVE_PROFILE", payload: profileId});

    store.dispatch(removeProfile(profileId));
  }
}



removeProfileBtn.addEventListener("click", handleRemoveProfile);


const averageAgeHandler = () => {
  const state = store.getState();
  const profiles = state.profile; 
  
  if (profiles.length === 0) {
    averageAge.textContent = "Average Age: No profiles";
    return;
  }
  
  const totalSum = profiles.reduce((sum, pro) => sum + Number(pro.age), 0);
  const totalAverage = totalSum / profiles.length;
  
  console.log(totalAverage, "totalAverage");
  averageAge.innerHTML = `<strong>Total Average Age: ${totalAverage.toFixed(1)}</strong>`;
};


