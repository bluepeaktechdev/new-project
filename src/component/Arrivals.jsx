import Card from "./Card";

const Arrivals = () => {
  return (
    <section className="py-[100px] px-[30px]">
      <header className="flex justify-between items-center ">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold">New Arrivals</h1>
          <p className="text-lg">
            Be the first to wear this season’s latest looks. Handpicked and
            freshly styled.
          </p>
        </div>
        <button className="px-8 py-3 rounded-full border-[1px] border-[#EF233C] text-[#EF233C]">
          SEE WHAT'S NEW
        </button>
      </header>

      <section className="mt-16 flex justify-center items-center w-full  ">
        <div className="grid grid-cols-3 gap-5">
          <Card
            pImage="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/1-300x349.png"
            productName=" Flowline Dresses "
            category="Women"
            price={"₹200.00 – ₹250.00"}
            color1="w-5 h-5 rounded-sm bg-[#8F3084]"
            color2="w-5 h-5 rounded-sm bg-[#29808A]"
            color3="w-5 h-5 rounded-sm bg-[#7D922F]"
          />
          <Card
            pImage="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/polo-tshirt.jpg"
            productName="Essential Polos "
            category="Men"
            price={"₹80.00 – ₹90.00"}
            color1="w-5 h-5 rounded-sm bg-[#7A6F98]"
            color2="w-5 h-5 rounded-sm bg-[#707070]"
            color3="w-5 h-5 rounded-sm bg-[#979D6D]"
          />
          <Card
            pImage="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/cream-tshirt-600x698.jpg"
            productName=" Cream T-Shirt"
            category="Men"
            price={"₹60.00 – ₹65.00"}
            color1="w-5 h-5 rounded-sm bg-[#AC7CA1]"
            color2="w-5 h-5 rounded-sm bg-[#7B8EAB]"
            color3="w-5 h-5 rounded-sm bg-[#7BAC85]"
          />
        </div>
      </section>
    </section>
  );
};

export default Arrivals;
