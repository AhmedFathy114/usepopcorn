import { useState , useEffect} from "react";
function useLocalstorage(initial , key) {
    const [value, setValue] = useState(function(){
        return JSON.parse(localStorage.getItem(key)) || initial;
      });

      useEffect(function(){
    localStorage.setItem(key,JSON.stringify(value));
  },[key, value])

  return [value , setValue];
}

export default useLocalstorage;
