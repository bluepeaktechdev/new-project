import data from "../data";
const Category = () => {
  return (
    <section className="bg-[#F7ECED]">
      {/* Header */}
      <header className="flex justify-center items-center mb-24 pt-24">
        <div className="space-y-6 text-center">
          <h1 className="text-5xl font-bold">Our Categories</h1>
          <p className="text-lg max-w-xl">
            Explore a wide range of styles, handpicked to suit every taste and
            need.
          </p>
        </div>
      </header>

      {/* Categories */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-20 px-[30px] pb-[100px]">
        {data.map((d, index) => (
          <article key={index} className="relative h-[400px] w-full">
            <div className="h-full border-2 border-black rounded-2xl overflow-hidden">
              <img
                src={d.image}
                alt={d.category}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-[70%] py-5 flex flex-col items-center bg-white rounded-3xl">
              <h2 className="font-bold mb-2">{d.category}</h2>
              <p className="text-red-500 font-medium cursor-pointer">
                Shop Now
              </p>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
};

export default Category;
