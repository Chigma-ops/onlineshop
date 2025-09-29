export default function Home() {
  const products = [
    {
      id: "1",
      name: "Chrome Hearts Horseshoe Floral Cross Sleeve Zip Up Hoodie",
      image:
        "https://images.stockx.com/images/Chrome-Hearts-Horseshoe-Floral-Cross-Sleeve-Zip-Up-Hoodie-Black-White.jpg?fit=fill&bg=FFFFFF&w=576&h=384&q=60&dpr=1&trim=color&updated_at=1694467919",
      price: 1750,
      features: ["100% Cotton", "Made in USA"],
    },
    {
      id: "2",
      name: "Handmade cotton navy backpack",
      image:
        "https://diamondbackbranding.com/cdn/shop/files/SMMD-GB20B-navy_result.webp?v=1728659786",
      price: 109,
      features: ["100% Cotton", "Made in USA"],
    },
    {
      id: "3",
      name: "Navy Blue Cotton Hoodie",
      image:
        "https://riseandfall.co/cdn/shop/files/APM-ZHOD-CSH-U9_1.png?v=1756806827&width=1946",
      price: 30,
      features: ["100% Cotton", "Made in USA"],
    },
    {
      id: "4",
      name: "Black COME TEES T-Shirt",
      image:
        "https://images.teemill.com/lkvjnjzjlutf4qdoofaehohxyprosx81kmywxm4pmrnxac5h.png.png?w=1080&h=auto",
      price: 25,
      features: ["100% Cotton", "Made in USA"],
    },
    {
      id: "5",
      name: "Cosmograph Daytona",
      image:
        "https://www.leonardojewelers.com/upload/rolex_v7/product/landscape/upright_m126506-0001.webp",
      price: 1750,
      features: ["Golden Stainless Steel", "Made in Switzerland"],
    },
    {
      id: "6",
      name: "Cartier Juste un Clou bracelet ",
      image:
        "https://www.gemaee.com/cdn/shop/files/54447aab-9e92-4e29-9eff-01349f9472df.png?v=1732791017&width=1080",
      price: 2112.5,
      features: ["18K Gold", "Made in France"],
    },
    {
      id: "7",
      name: "Supreme Black underwear",
      image:
        "https://n-hype.com/cdn/shop/files/SupremexHanesBoxerBriefs_Black_Bokserki_FrontLodzPolskaNHype.png?v=1717588040&width=1080",
      price: 1750,
      features: ["secondary Cotton", "Made in USA"],
    },
    {
      id: "8",
      name: "Chrome Hearts Horseshoe Floral Cross Sleeve Zip Up Hoodie",
      image:
        "https://images.stockx.com/images/Chrome-Hearts-Horseshoe-Floral-Cross-Sleeve-Zip-Up-Hoodie-Black-White.jpg?fit=fill&bg=FFFFFF&w=576&h=384&q=60&dpr=1&trim=color&updated_at=1694467919",
      price: 1750,
      features: ["100% Cotton", "Made in USA"],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-between ">
      <header className="flex flex-row items-center justify-center mx-auto  p-4 mb-10 w-full sticky bg-white/90 backdrop-blur-sm border-b border-purple-200 top-0 right-0 left-0 ">
        <div className="flex flex-row gap-auto w-full justify-between container mx-auto">
          <div className="p-2">
            <div className="text-4xl font-bold text-center text-purple-800 p-4">
              Nest Shop
            </div>
          </div>
          <div className="p-2">
            <div className="text-4xl font-bold text-center text-purple-800">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="purple"
                className="w-[50px] h-[50px]"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-4 w-full container mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="border border-gray-300 p-4 shadow-md bg-white rounded-lg justify-center items-center flex flex-col"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-64 h-64 object-cover rounded-lg"
            />
            <div className="mt-4 text-center">
              <h2 className="text-xl font-bold text-purple-800">
                {product.name}
              </h2>
              <p className="text-lg text-gray-500 mt-2">${product.price}</p>
              <div className="mt-4">
                <ul className="list-disc list-inside text-left text-gray-600 ">
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}