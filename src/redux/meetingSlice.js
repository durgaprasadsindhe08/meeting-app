import { createSlice } from "@reduxjs/toolkit";

export const meetingSlice = createSlice({
  name: "importantmeetings",

  
  initialState: {
    items: []
  },

  reducers: {
    addToImportantMeetings: (state, action) => {
      let existingItems=state.items.find((item)=>item===action.payload)
      if(!existingItems){
  state.items.push(action.payload); 
      }
    else{
      alert('Alreay Marked as Important Meetings  ')
    }
    },
    deleteFromImportantMeetings:(state,action)=>{
      state.items=state.items.filter(item=>item!=action.payload)
    }
  }
});


export const {addToImportantMeetings, deleteFromImportantMeetings } = meetingSlice.actions;

export default meetingSlice.reducer;