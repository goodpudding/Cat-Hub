import axios from "axios";

import { CatBreedProps, CatFilterProps } from "@/types";

const CAT_API_KEY = process.env.CAT_API_KEY || "";

export const calculateCatAdoptionScore = (cat: CatBreedProps) => {
  const {
    adaptability,
    affection_level,
    child_friendly,
    dog_friendly,
    social_needs,
    stranger_friendly,
  } = cat;

  const adoptionScore =
    adaptability +
    affection_level +
    child_friendly +
    dog_friendly +
    social_needs +
    stranger_friendly;

  return adoptionScore;
};

export const fetchCatBreeds = async () => {
  const config = {
    headers: {
      "x-api-key": CAT_API_KEY,
    },
  };

  const response = await axios.get("https://api.thecatapi.com/v1/breeds", config);
  return response.data;
};

export const filterCatBreeds = (
  cats: CatBreedProps[],
  filters: CatFilterProps = {}
) => {
  const breed = filters.breed?.toLowerCase().trim();
  const origin = filters.origin?.toLowerCase().trim();
  const trait = filters.trait?.toLowerCase().trim();

  return cats.filter((cat) => {
    const matchesBreed =
      !breed ||
      cat.name.toLowerCase().includes(breed) ||
      cat.temperament.toLowerCase().includes(breed) ||
      cat.description.toLowerCase().includes(breed);

    const matchesOrigin = !origin || cat.origin.toLowerCase() === origin;

    const matchesTrait =
      !trait ||
      (trait === "hypoallergenic" && cat.hypoallergenic === 1) ||
      (trait === "child_friendly" && cat.child_friendly >= 4) ||
      (trait === "dog_friendly" && cat.dog_friendly >= 4) ||
      (trait === "energy_level" && cat.energy_level >= 4) ||
      (trait === "low_shedding" && cat.shedding_level <= 2);

    return matchesBreed && matchesOrigin && matchesTrait;
  });
};

export const fetchBreedImages = async (cat: CatBreedProps) => {
  const config = {
    headers: {
      "x-api-key": CAT_API_KEY,
    },
  };

  try {
    const response = await axios.get(
      `https://api.thecatapi.com/v1/images/search?limit=5&breed_ids=${cat.id}`,
      config
    );

    const urls = response.data.map((imgObj: { url: string }) => imgObj.url);
    return urls.length > 0 ? urls : getFallbackBreedImages(cat);
  } catch (error) {
    return getFallbackBreedImages(cat);
  }
};

export const generateCatInfoLinks = (cat: CatBreedProps) => {
  const { cfa_url, vetstreet_url, vcahospitals_url, wikipedia_url } = cat;
  return {
    cfa: cfa_url,
    vetstreet: vetstreet_url,
    vca: vcahospitals_url,
    wikipedia: wikipedia_url,
  };
};

export const generateCatProfile = (cat: CatBreedProps) => {
  const {
    name,
    description,
    temperament,
    origin,
    life_span,
    weight,
  } = cat;

  return {
    name,
    description,
    temperament,
    origin,
    lifeSpan: life_span,
    weight: `${weight.imperial} lbs (${weight.metric} kg)`,
  };
};

export const updateSearchParams = (type: string, value: string) => {
  const searchParams = new URLSearchParams(window.location.search);

  if (value) {
    searchParams.set(type, value);
  } else {
    searchParams.delete(type);
  }

  const newPathname = `${window.location.pathname}?${searchParams.toString()}`;
  return newPathname;
};

export const deleteSearchParams = (type: string) => {
  const newSearchParams = new URLSearchParams(window.location.search);
  newSearchParams.delete(type.toLocaleLowerCase());
  const newPathname = `${window.location.pathname}?${newSearchParams.toString()}`;
  return newPathname;
};

export const getFallbackBreedImages = (cat: CatBreedProps) => {
  if (!cat.reference_image_id) {
    return [];
  }

  return [`https://cdn2.thecatapi.com/images/${cat.reference_image_id}.jpg`];
};

export const getAdoptionSearchLinks = (breedName: string) => {
  const encodedBreed = encodeURIComponent(breedName);

  return {
    petfinder: `https://www.petfinder.com/search/cats-for-adoption/?breed%5B0%5D=${encodedBreed}`,
    adoptAPet: `https://www.adoptapet.com/s/adopt-a-${encodeURIComponent(
      breedName.toLowerCase().replace(/\s+/g, "-")
    )}`,
  };
};