import {
  createContext,
  useEffect,
  useContext,
  useReducer,
  useMemo,
  useCallback,
} from "react";

const BASE_URL =
  "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json";

const CoffeeContext = createContext();

const initialState = {
  coffee: [],
  isLoading: false,
  currentFilter: "all",
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };

    case "coffee/loaded":
      return {
        ...state,
        isLoading: false,
        coffee: action.payload,
      };

    case "coffee/available":
      return {
        ...state,
        currentFilter: action.payload,
      };

    case "rejected":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    default:
      throw new Error("Unknown action type");
  }
}

function CoffeeProvider({ children }) {
  const [{ coffee, isLoading, currentFilter, error }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  useEffect(function () {
    // 1. Create a new AbortController instance
    const controller = new AbortController();

    async function fetchCoffee() {
      dispatch({ type: "loading" });

      try {
        // 2. Pass the controller's signal to your fetch request
        const res = await fetch(`${BASE_URL}`, {
          signal: controller.signal,
        });

        const data = await res.json();
        dispatch({ type: "coffee/loaded", payload: data });
      } catch (err) {
        // 3. Handle the AbortError separately!
        // When we abort the request, fetch throws a specific error called "AbortError".
        // We don't want to dispatch our "rejected" state for a deliberate cancellation.
        if (err.name === "AbortError") {
          console.log("Fetch aborted");
        } else {
          dispatch({
            type: "rejected",
            payload: "There was an error loading coffee...",
          });
        }
      }
    }

    fetchCoffee();

    // 4. Return a cleanup function
    // React runs this cleanup function right before the component unmounts.
    return () => {
      controller.abort();
    };
  }, []);

  /* 
  useCallback caches the function itself. It tells React, 
  "Unless the dependencies of this function change, 
  keep giving me the exact same function reference from memory."
  Because useCallback keeps the function reference stable, 
  the useMemo dependency array doesn't get triggered unnecessarily, 
  and your context object stays safely cached.
  Senior Dev Rule of Thumb: If a function is included in the dependency
  array of a useEffect or a useMemo, that function almost always 
  needs to be wrapped in useCallback.
*/

  const toggleAvailabilityFilter = useCallback((option) => {
    dispatch({ type: "coffee/available", payload: option });
  }, []);

  const contextValue = useMemo(
    () => ({
      coffee,
      isLoading,
      currentFilter,
      error,
      toggleAvailabilityFilter,
    }),
    [coffee, isLoading, currentFilter, error, toggleAvailabilityFilter],
  );

  return (
    <CoffeeContext.Provider value={contextValue}>
      {children}
    </CoffeeContext.Provider>
  );
}

function useCoffee() {
  const context = useContext(CoffeeContext);
  if (context === undefined)
    throw new Error("CoffeeContext was used outside the CoffeeProvider");
  return context;
}

export { CoffeeProvider, useCoffee };
