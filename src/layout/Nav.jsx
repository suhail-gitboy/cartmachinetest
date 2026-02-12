import { ShoppingCart } from "lucide-react";

export default function Nav({ cartlength, count, setCount, name, allcategories, switchcategory, category }) {

    return (
        <div className="h-auto fixed left-0 right-0 top-0 bg-gray-50">

            <div className="sticky top-0 z-50 bg-white shadow-sm">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-semibold text-gray-800">
                        {name}
                    </h1>

                    <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
                        <span className="cursor-pointer hover:text-red-500">
                            My Orders
                        </span>
                        <div className="relative cursor-pointer">
                            <ShoppingCart className="w-5 h-5" />
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                {cartlength}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Category Tabs */}
                <div className="">
                    <div className="overflow-auto  w-full   mx-auto px-4 flex  overflow-x-auto">
                        {allcategories?.map((cat, index) => (
                            <button
                                onClick={() => switchcategory(cat)}
                                key={index}
                                className={`py-3 text-sm font-medium whitespace-nowrap px-3 border-b-2 transition ${category === cat
                                    ? "border-red-500 text-red-500"
                                    : "border-transparent text-gray-600 hover:text-red-500"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>



        </div>
    );
}