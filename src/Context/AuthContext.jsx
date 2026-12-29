
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";
import { supabase } from "../Services/supabase";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [askLogout, setAskLogout] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setCurrentUser } = useContext(UserContext);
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

      const { data: existingUser, error: usernameError } =
        await supabase
          .from("Users")
          .select("username")
          .eq("username", signupForm.username)
          .maybeSingle();

      if (usernameError) throw usernameError;

      if (existingUser) {
        throw new Error("Username already exists.");
      }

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

      const { error } = await supabase.auth.signInWithPassword({
        email: loginForm.email,
        password: loginForm.password,
      });

      if (error) throw error;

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
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      localStorage.removeItem("currentuser");
      setCurrentUser(null);
      setAskLogout(false);

      nav("/login");
    } catch (error) {
      console.error("Logout error:", error.message);
    }
  };

  // ==========================
  // KEEP USER LOGGED IN
  // ==========================

  useEffect(() => {
    let mounted = true;

    const getSession = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        console.error("Session error:", error.message);
        return;
      }

      if (session?.user) {
        const { data: profile, error: profileError } =
          await supabase
            .from("Users")
            .select("*")
            .eq("email", session.user.email)
            .single();

        if (profileError) {
          console.error("Profile error:", profileError.message);
          return;
        }

        if (mounted && profile) {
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
          const { data: profile, error } = await supabase
            .from("Users")
            .select("*")
            .eq("email", session.user.email)
            .single();

          if (error) {
            console.error("Profile update error:", error.message);
            return;
          }

          if (mounted && profile) {
            setCurrentUser(profile);

            localStorage.setItem(
              "currentuser",
              JSON.stringify(profile)
            );
          }
        } else if (mounted) {
          setCurrentUser(null);
          localStorage.removeItem("currentuser");
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [setCurrentUser]);

  // ==========================
  // CHANGE PASSWORD
  // ==========================

  const ChangePassword = async (newPassword) => {
    if (!newPassword || newPassword.length < 6) {
      throw new Error(
        "Your new password must contain at least 6 characters."
      );
    }

    try {
      setLoading(true);

      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      if (!session?.user) {
        throw new Error(
          "Your session has expired. Please log in again."
        );
      }

      const { data, error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      if (!data?.user) {
        throw new Error(
          "The password update could not be confirmed. Please try again."
        );
      }

      return {
        success: true,
        message: "Password changed successfully.",
      };
    } catch (error) {
      console.error("Change password error:", error);

      throw new Error(
        error.message || "Unable to change your password."
      );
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
