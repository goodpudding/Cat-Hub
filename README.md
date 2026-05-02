# Cat Hub

Cat Hub helps people compare cat breeds, understand breed characteristics, and jump into live adoption searches for breeds that look like a good match.

## Features

- Browse breed profiles from [TheCatAPI](https://thecatapi.com/)
- Search breeds by name, temperament, or description
- Filter by origin and common adoption traits such as kid friendly, dog friendly, hypoallergenic, high energy, and low shedding
- Review characteristics, metrics, photos, and external breed resources in a detail modal
- Open live breed searches on Petfinder and Adopt a Pet

## Getting Started

```sh
npm install
npm run dev
```

Create a `.env` file with a TheCatAPI key if you have one:

```sh
CAT_API_KEY=your_key_here
```

The app can still fetch public breed data without a key, but a key is recommended for reliable image requests.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios

