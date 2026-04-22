import { createContext } from "react";

export const  AppContext = createContext();

export const AppContextProvider = ( props ) => {
  const value = {
    // Add any state or functions you want to share across components here
  }
  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  )
}
