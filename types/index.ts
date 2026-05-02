import { MouseEventHandler } from "react";

export interface CatBreedProps {
  weight: { imperial: string; metric: string };
  origin: string;
  description: string;
  id: string;
  name: string;
  alt_names: string;
  cfa_url?: string;
  vetstreet_url?: string;
  vcahospitals_url?: string;
  temperament: string;
  country_codes: string;
  country_code: string;
  life_span: string;
  indoor: number;
  lap: number;
  adaptability: number;
  affection_level: number;
  child_friendly: number;
  dog_friendly: number;
  energy_level: number;
  grooming: number;
  health_issues: number;
  intelligence: number;
  shedding_level: number;
  social_needs: number;
  stranger_friendly: number;
  vocalisation: number;
  experimental: number;
  hairless: number;
  natural: number;
  rare: number;
  rex: number;
  suppressed_tail: number;
  short_legs: number;
  wikipedia_url?: string;
  hypoallergenic: number;
  reference_image_id: string;
}


export interface CatFilterProps {
  breed?: string;
  origin?: string;
  temperament?: string;
  trait?: string;
}

export interface HomeProps {
  searchParams: CatFilterProps;
}

export interface CustomButtonProps {
  isDisabled?: boolean;
  btnType?: "button" | "submit";
  containerStyles?: string;
  textStyles?: string;
  title: string;
  rightIcon?: string;
  handleClick?: MouseEventHandler<HTMLButtonElement>;
}

export interface OptionProps {
  title: string;
  value: string;
}

export interface CustomFilterProps {
  title: string;
  paramName: keyof CatFilterProps;
  options: OptionProps[];
}

export interface ShowMoreProps {
  pageNumber: number;
  isNext: boolean;
}

export interface SearchOriginProps {
  origin: string;
  setOrigin: (origin: string) => void;
}

export interface SearchBreedProps{
  breed: string;
  setBreed: (breed: string) => void;
}
