import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";
import { supabase } from "../Services/supabase";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [askLogout, setAskLogout] = useState(false);

  const { setCurrentUser } = useContext(UserContext);

  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  // ==========================
  // SIGNUP FORM
  // ==========================

  const [signupForm, setSignupForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  // ==========================
  // LOGIN FORM
  // ==========================

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  // ==========================
  // SIGNUP
  // ==========================

  const createAccount = async (e) => {
    e.preventDefault();

    if (
      !signupForm.username.trim() ||
      !signupForm.email.trim() ||
      !signupForm.password.trim()
    ) {
      throw new Error("Please fill in all fields.");
    }

    try {
      setLoading(true);

      // Check Username

      const { data: existingUser } = await supabase
        .from("Users")
        .select("username")
        .eq("username", signupForm.username)
        .maybeSingle();

      if (existingUser) {
        throw new Error("Username already exists.");
      }

      // Create Auth Account

      const { error } = await supabase.auth.signUp({
        email: signupForm.email,
        password: signupForm.password,
        options: {
          data: {
            username: signupForm.username,
          },
        },
      });

      if (error) throw error;

      // Save User Profile

      const { error: profileError } = await supabase
        .from("Users")
        .insert([
          {
            username: signupForm.username,
            email: signupForm.email,
            role: "user",
          },
        ]);

      if (profileError) throw profileError;

      const user = {
        username: signupForm.username,
        email: signupForm.email,
        role: "user",
      };

      localStorage.setItem(
        "currentuser",
        JSON.stringify(user)
      );

      setCurrentUser(user);

      nav("/");
    } catch (error) {
      throw new Error(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // LOGIN
  // ==========================

  const Login = async (e) => {
    e.preventDefault();

    if (
      !loginForm.email.trim() ||
      !loginForm.password.trim()
    ) {
      throw new Error("Please enter your email and password.");
    }

    try {
      setLoading(true);

      const { error } =
        await supabase.auth.signInWithPassword({
          email: loginForm.email,
          password: loginForm.password,
        });

      if (error) throw error;

      // Get User Profile

      const {
        data: profile,
        error: profileError,
      } = await supabase
        .from("Users")
        .select("*")
        .eq("email", loginForm.email)
        .single();

      if (profileError) throw profileError;

      localStorage.setItem(
        "currentuser",
        JSON.stringify(profile)
      );

      setCurrentUser(profile);

      // Redirect by role

      if (profile.role === "admin") {
        nav("/admin");
      } else {
        nav("/");
      }

    } catch (error) {
      throw new Error(error.message);
    } finally {
      setLoading(false);
    }
  };

    // ==========================
  // LOGOUT
  // ==========================

  const logout = async () => {
    try {
      await supabase.auth.signOut();

      localStorage.removeItem("currentuser");

      setCurrentUser(null);

      setAskLogout(false);

      nav("/login");

    } catch (error) {
      console.log(error.message);
    }
  };

  // ==========================
  // KEEP USER LOGGED IN
  // ==========================

  useEffect(() => {

    const getSession = async () => {

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {

        const { data: profile } = await supabase
          .from("Users")
          .select("*")
          .eq("email", session.user.email)
          .single();

        if (profile) {

          setCurrentUser(profile);

          localStorage.setItem(
            "currentuser",
            JSON.stringify(profile)
          );

        }

      }

    };

    getSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      async (_event, session) => {

        if (session?.user) {

          const { data: profile } = await supabase
            .from("Users")
            .select("*")
            .eq("email", session.user.email)
            .single();

          if (profile) {

            setCurrentUser(profile);

            localStorage.setItem(
              "currentuser",
              JSON.stringify(profile)
            );

          }

        } else {

          setCurrentUser(null);

          localStorage.removeItem("currentuser");

        }

      }
    );

    return () => subscription.unsubscribe();

  }, [setCurrentUser]);

  // ==========================
  // CHANGE PASSWORD
  // ==========================

  const ChangePassword = async (newPassword) => {

    try {

      setLoading(true);

      const { error } =
        await supabase.auth.updateUser({
          password: newPassword,
        });

      if (error) throw error;

      return {
        success: true,
        message: "Password changed successfully.",
      };

    } catch (error) {

      throw new Error(error.message);

    } finally {

      setLoading(false);

    }

  };

  return (
    <AuthContext.Provider
      value={{
        loading,

        signupForm,
        setSignupForm,
        createAccount,

        loginForm,
        setLoginForm,
        Login,

        logout,

        ChangePassword,

        askLogout,
        setAskLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );

};