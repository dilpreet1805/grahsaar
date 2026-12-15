export type ChartStyle = "north" | "south";
export type Language = "en" | "hi" | "pa";

export type BirthDetails = {
  name: string;
  date: string;
  timeFrom: string;
  timeTo: string;
  approximate: boolean;
  place: string;
  chartStyle: ChartStyle;
  language: Language;
  religion: string;
};

export type BirthErrors = Partial<Record<keyof BirthDetails,string>>;

export const emptyBirth: BirthDetails = {
  name: "",
  date: "",
  timeFrom: "",
  timeTo: "",
  approximate: false,
  place: "",
  chartStyle: "north",
  language: "en",
  religion: "",
};

const NAME_PATTERN = /^[\p{L}\p{M}\s.'-]{2,60}$/u;

export function validateBirth(d: BirthDetails): BirthErrors {
    const errors: BirthErrors = {};

    const name = d.name.trim();
    if(!name) errors.name = "Please enter your name.";
    else if (!NAME_PATTERN.test(name)) errors.name = "Use letters only, 2 to 60 characters.";

    if(!d.date) {
        errors.date = "Please enter your date of birth.";
    } else {
        const dob = new Date(`${d.date}T00:00:00`);
        if (dob > new Date()) errors.date = "Date of birth can't be in the future.";
        else if (dob.getFullYear() < 1900) errors.date = "Please enter a year from 1900 onwards.";
    }

    if (!d.timeFrom) errors.timeFrom = "Please enter your time of birth.";

    if (d.approximate) {
        if (!d.timeTo) errors.timeTo = "Please enter the latest possible time.";
        else if (d.timeFrom && d.timeTo <= d.timeFrom) errors.timeTo = "This must be later than the first time.";
    }

    if (d.place.trim().length < 2) errors.place = "Please enter your place of birth.";

    return errors;
}

export function cleanBirth(d: BirthDetails): BirthDetails {
    return {
        ...d,
        name: d.name.trim().replace(/\s+/g, " "),
        place: d.place.trim(),
        timeTo: d.approximate ? d.timeTo : "",
    }
}