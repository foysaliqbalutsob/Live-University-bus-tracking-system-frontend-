import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, FacebookAuthProvider, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../Firebase/firebase.init';

const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading,setLoading] = useState(true);



    const registerUser = (email, password) =>{
        setLoading(true);
       return  createUserWithEmailAndPassword(auth, email, password)
    };

    const signInUser = (email, password)=>{
        setLoading(true);
        return signInWithEmailAndPassword(auth,email, password);

    };

  
  
  const forgetPassword = (email) => {
    setLoading(true);
        return sendPasswordResetEmail(auth, email);
    };



    const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

// Google Sign Up/In
const googleSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
};

// Facebook Sign Up/In
const facebookSignIn = () => {
    setLoading(true);
    return signInWithPopup(auth, facebookProvider);
};
const logOut =()=>{
    setLoading(true);
    signOut(auth)

}




useEffect(()=>{
    const unSubscribe= onAuthStateChanged(auth, (currentUser)=>{
        setUser(currentUser);
        setLoading(false);

    });
    return ()=>{
        unSubscribe();
    }

},[])













    const authInfo ={
        registerUser,
        signInUser,
        forgetPassword,
        googleSignIn,   // 🌟 অতিরিক্ত মেথড ১
    facebookSignIn,
    user, setUser,
    loading,setLoading,
    logOut


    }
    return (
        <AuthContext value={authInfo}>
            {
                children
            }
            
        </AuthContext  >
    );
};

export default AuthProvider;