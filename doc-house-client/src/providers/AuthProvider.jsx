import { createContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import app from './../pages/firebase/firebase.config';
import useAxiosPublic from './../hooks/useAxiosPublic';

export const AuthContext=createContext(null);
const auth=getAuth(app);

const AuthProvider = ({children}) => {
    const provider = new GoogleAuthProvider();
    const [user, setUser]=useState(null);
    const [loading, setLoading]=useState(true);
    const axiosPublic=useAxiosPublic();

    const createNewUser=(email, password)=>{
      setLoading(true);
      return createUserWithEmailAndPassword(auth, email, password);
    }

    const loginUser=(email, password)=>{
      setLoading(true);
      return signInWithEmailAndPassword(auth, email, password);
    }

    const updateUserProfile=(name, photoUrl)=>{
      setLoading(true);
      return updateProfile(auth.currentUser, {
        displayName:name,
        photoURL:photoUrl
      })
    }

    const googleSignIn=()=>{
      setLoading(true);
      return signInWithPopup(auth, provider);
    }

    const logOut=()=>{
      setLoading(true);
      return signOut(auth);
    }

    useEffect(()=>{
      const unsubscribe=onAuthStateChanged(auth, currentUser=>{
        setUser(currentUser);
        if(currentUser){
          const userInfo={email:currentUser.email};
          axiosPublic.post("/jwt", userInfo)
          .then(res=>{
            if(res.data.token){
              localStorage.setItem("access-token", res.data.token);
            }
          }) 
        }
        else{
          localStorage.removeItem("access-token");
        }
        setLoading(false);
      })
      return ()=>{
        unsubscribe();
      }
    },[axiosPublic])


    const authInfo={
        user,
        loading,
        createNewUser,
        loginUser,
        updateUserProfile,
        googleSignIn,
        logOut,
    }
  return (
    <AuthContext.Provider value={authInfo}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider