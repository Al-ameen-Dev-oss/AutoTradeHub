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

  // Signup Form
  const [signupForm, setSignupForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  // Login Form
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

      // Check if username already exists
      const { data: existingUser } = await supabase
        .from("Users")
        .select("username")
        .eq("username", signupForm.username)
        .maybeSingle();

      if (existingUser) {
        throw new Error("Username already exists.");
      }

      // Create Auth Account
      const { data, error } = await supabase.auth.signUp({
        email: signupForm.email,
        password: signupForm.password,
        options: {
          data: {
            username: signupForm.username,
          },
        },
      });

      if (error) throw error;

      // Save Profile
      const { error: profileError } = await supabase
        .from("Users")
        .insert([
          {
            username: signupForm.username,
            email: signupForm.email,
          },
        ]);

      if (profileError) throw profileError;

      const user = {
        username: signupForm.username,
        email: signupForm.email,
      };

      localStorage.setItem("currentuser", JSON.stringify(user));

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

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: loginForm.email,
          password: loginForm.password,
        });

      if (error) throw error;

      // Get User Profile
      const { data: profile, error: profileError } =
        await supabase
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

      nav("/");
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
    await supabase.auth.signOut();

    localStorage.removeItem("currentuser");

    setCurrentUser(null);

    setAskLogout(false);

    nav("/login");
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

          setCurrentUser(profile);
        } else {
          setCurrentUser(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [setCurrentUser]);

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
        askLogout,
        setAskLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};