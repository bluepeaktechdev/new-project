import Card from "./Card";

const Seller = () => {
  return (
    <section className="py-[100px] px-[30px]">
      
      <header className="text-center space-y-4">
        <h1 className="text-5xl font-bold">Bestsellers</h1>
        <p className="text-lg max-w-xl mx-96">
          From cult-favorite jackets to must-have dresses – These are our customer faves.
        </p>
      </header>

      
      <section className="mt-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <Card
            pImage="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/Girl-Purple-300x349.png"
            productName="Summer T-Shirt"
            category="Women"
            price="₹130.00 – ₹135.00"
            color1="w-5 h-5 rounded-sm bg-[#76325D]"
            color2="w-5 h-5 rounded-sm bg-[#2F4D72]"
            color3="w-5 h-5 rounded-sm bg-[#256660]"

          />
          <Card
            pImage="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/Jack-Main-300x349.png"
            productName="Jacket Combo"
            category="Men"
            price="₹200.00 – ₹210.00"
            color1="w-5 h-5 rounded-sm bg-[#E19CE4]"
            color2="w-5 h-5 rounded-sm bg-[#608BAC]"
            color3="w-5 h-5 rounded-sm bg-[#75BC95]"
          />
          <Card
            pImage="https://websitedemos.net/clothing-store-04/wp-content/uploads/sites/1538/2025/05/cream-tshirt-600x698.jpg"
            productName="Cream T-Shirt"
            category="Men"
            price="₹60.00 – ₹65.00"
            color1="w-5 h-5 rounded-sm bg-[#AC7CA1]"
            color2="w-5 h-5 rounded-sm bg-[#7B8EAB]"
            color3="w-5 h-5 rounded-sm bg-[#7BAC85]"
          />
        </div>
      </section>
    </section>
  );
};

export default Seller;
