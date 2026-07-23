import { createContext, useContext, useState } from "react";
import { UserContext } from "./UserContext";
import { UpdateUser } from "../Services/Users";

export const SettingsContext = createContext();

export const SettingsProvider = ({ children }) => {
    const { currentUser, setCurrentUser } = useContext(UserContext);

    const [loading, setLoading] = useState(false);

    const [profile, setProfile] = useState({
        username: "",
        email: "",
        phone: "",
        location: "",
    });

    const loadProfile = () => {
        if (!currentUser) return;

        setProfile({
            username: currentUser.username || "",
            email: currentUser.email || "",
            phone: currentUser.phone || "",
            location: currentUser.location || "",
        });
    };

    const updateProfile = async () => {
        try {
            setLoading(true);

            const updatedUser = await UpdateUser(currentUser.id, profile);

            setCurrentUser(updatedUser);

            localStorage.setItem(
                "currentuser",
                JSON.stringify(updatedUser)
            );

            alert("Profile updated successfully!");
        } catch (error) {
            alert(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SettingsContext.Provider
            value={{
                profile,
                setProfile,
                loadProfile,
                updateProfile,
                loading,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
};