export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  country:string;
}

export interface Country {
  name: CountryName;
}

export interface CountryName {
  common: string;
  official: string;
  nativeName: {
    [key: string]: NativeName; // because the API has dynamic keys like "cat", "eng", etc.
  };
}

export interface NativeName {
  official: string;
  common: string;
}