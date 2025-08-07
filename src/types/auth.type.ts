export interface User {
  id: string;
  gender: "male" | "female" | "unknown";
  name: {
    title?: string;
    first: string;
    last: string;
  };
  location: {
    street?: {
      number: number;
      name: string;
    };
    city: string;
    state?: string;
    country: string;
    postcode?: number; // تغییر از string | number به number
    coordinates?: {
      latitude: string; // تغییر به string چون API string میده
      longitude: string; // تغییر به string چون API string میده
    };
    timezone?: {
      offset: string;
      description: string;
    };
  };
  email: string;
  login?: {
    uuid: string;
    username: string;
    password: string;
    salt: string;
    md5: string;
    sha1: string;
    sha256: string;
  };
  dob?: {
    date: string; // تغییر به string
    age: number;
  };
  registered?: {
    date: string; // تغییر به string
    age: number;
  };
  phone: string;
  cell?: string;
  id_info?: {
    name: string;
    value: string;
  };
  picture: {
    large: string;
    medium: string;
    thumbnail: string;
  };
  nat: string;
}

export interface CompanyApiResponse {
  results: Array<{
    gender: "male" | "female";
    name: {
      title: string;
      first: string;
      last: string;
    };
    location: {
      street: {
        number: number;
        name: string;
      };
      city: string;
      state: string;
      country: string;
      postcode: number;
      coordinates: {
        latitude: string;
        longitude: string;
      };
      timezone: {
        offset: string;
        description: string;
      };
    };
    email: string;
    login: {
      uuid: string;
      username: string;
      password: string;
      salt: string;
      md5: string;
      sha1: string;
      sha256: string;
    };
    dob: {
      date: string;
      age: number;
    };
    registered: {
      date: string;
      age: number;
    };
    phone: string;
    cell: string;
    id: {
      name: string;
      value: string;
    };
    picture: {
      large: string;
      medium: string;
      thumbnail: string;
    };
    nat: string;
  }>;
  info: {
    seed: string;
    results?: number;
    page?: number;
    version?: string;
  };
}

export interface AuthContextType {
  user: User | null;
  login: (phoneNumber: string, useCompanyApi?: boolean) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export interface LoginFormData {
  phoneNumber: string;
}

export interface ApiConfig {
  companyApi: string;
  randomUserApi: string;
}
