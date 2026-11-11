import { createContext, useContext, useState, type ReactNode} from "react";
import {emptyProfile, type Profile} from "../profile/profile";

type ProfileContextValue = {
	profile: Profile;
	setProfile: (profile: Profile) => void;
};

const ProfileContext = createContext<ProfileConetextValue | null>(null);

export function ProfileProvider({children}:{childern: ReactNode}){
	const [profile, setProfile] = useState<Profile>(emptyProfile);
	return(
		<ProfileContext.Provider value={{profile, setProfile}}>
			{children}
		</ProfileContext.Provider>
	);
}

export function useProfileContext(){
	const value = useContext(ProfileContext);
	if(!value){
		throw new Error("useProfileContext must be used inside ProfileProvider");
	}
	return value;
}
