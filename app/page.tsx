import { Hero, SearchBar, CustomFilter, CatCard } from "@/components";
import { breedInfo, characteristics } from "@/constants";
import { HomeProps } from "@/types";
import { fetchCatBreeds, filterCatBreeds } from "@/utils";

export default async function Home({ searchParams }: HomeProps) {
  const allCats = await fetchCatBreeds();
  const filteredCats = filterCatBreeds(allCats, searchParams);

  const isDataEmpty = !Array.isArray(filteredCats) || filteredCats.length < 1;
  return (
    <main className="overflow-hidden">
      <Hero />
      <div className="mt-12 padding-x padding-y max-width" id="discover">
        <div className="home__text-container">
          <h1 className="text-4xl font-extrabold">Cat Catalog</h1>
          <p>
            Search cat breeds, compare their personalities, and check live
            adoption searches for the breeds that fit your home.
          </p>
        </div>
        <div className="home__filters">
          <SearchBar />
          <div className="home__filter-container">
            <CustomFilter
              title="Breed Origin"
              paramName="origin"
              options={breedInfo}
            />
            <CustomFilter
              title="Best For"
              paramName="trait"
              options={characteristics}
            />
          </div>
        </div>

        {!isDataEmpty ? (
          <section>
            <p className="mt-8 text-sm text-gray-600">
              Showing {filteredCats.length} of {allCats.length} breeds. Open a
              breed to compare traits and find cats for adoption.
            </p>
            <div className="home__cats-wrapper">
              {filteredCats.map((cat) => (
                <CatCard key={cat.id} cat={cat} />
              ))}
            </div>
          </section>
        ) : (
          <div className="home__error-container">
            <h2 className="text-black text-xl font-bold">Oops, no results</h2>
            <p>Try searching for another breed, origin, or adoption trait.</p>
          </div>
        )}
      </div>
    </main>
  );
}
