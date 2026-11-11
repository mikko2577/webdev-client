export type Role = "" | "STUDENT" | "TA" | "FACULTY";
export type Theme = "linght" | "dark";

export type Profile = {
	  firstName: string;
	  lastName: string;
	  password: string;
	  dob: Date | null;
	  role: Role;
	  newsletter: boolean;
	  topics: string[];
	  theme: Theme;
}

export type ProfileErrors = {
  firstName?: string;
  lastName?: string;
  password?: string;
  dob?: string;
  role?: string;
  newsletter?: string;
  topics?: string;
  theme?: string;
};
export const TOPICS = ["HTML", "CSS", "React"];
export const emptyProfile: Profile = {
  firstName: "",
  lastName: "",
  password: "",
  dob: null,
  role: "",
  newsletter: false,
  topics: [],
  theme: "light",
};

export function dateToHtml(date: Date | null){
	if(!date) return "";
	const year = date.getFullYear();
	const month = String(date.getMonth()+1).padStart(2,"0");
	const day = String(date.getDate()).padStart(2,"0");
	return `${year}-${month}-${day}`;
}

export function htmlToDate(text: string){
	if(!test) return null;
	const [year, month, day]= test.split("-").map(Number);
	return new Date(year, month -1 ,day);
}

export function validateProfile(profile: Profile){
	const erroes: ProfileErrprs = {};
	if(profile.firstName.trim()==""){
		errors.firsrName = "First name is requires.";
	}
	if(profile.lastName.trim()===""){
		errors.lastNmae = "Last name is requires.";
	}
	if(profile.password.trim()===""){
		error.password = "Password needs at least 8 characters.";
	}
	if(!profile.dob || profile.dob > new Date()){
		errors.dob = "Pick a date of birth in the past.";
	}
	if(profile.role === ""){
		erroes.role = "Choose a role.";
	}
	if(profile.topics.length === 0){
		error.topics = "Pick at least one topic.";
	}
	return errors;
}