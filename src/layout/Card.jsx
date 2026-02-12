import React, { useState } from 'react'

const Card = ({ item, count, setCount, addTocart, remove }) => {

    return (
        <div key={item.dish_name} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-5 flex flex-col md:flex-row md:items-center justify-between gap-6">


            <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-800">
                    {item.dish_name}
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    {item.dish_currency} {item.dish_price}
                </p>

                <p className="text-sm text-gray-600 mt-2 max-w-xl">
                    {item.dish_description}
                </p>

                <p className="text-xs text-gray-400 mt-2">
                    {item.calories} calories
                </p>


                <div className="mt-4 inline-flex items-center bg-green-500 rounded-full overflow-hidden">
                    <button
                        onClick={() => remove(item)}
                        className="px-4 py-1 text-white text-lg font-semibold"
                    >
                        -
                    </button>

                    <span className="px-4 py-1 text-white font-medium">
                        {count}
                    </span>

                    <button
                        onClick={() => addTocart(item)}
                        className="px-4 py-1 text-white text-lg font-semibold"
                    >
                        +
                    </button>
                </div>

                {item.addonCat.length > 0 && (
                    <p className="text-xs text-red-500 mt-2">
                        Customization available
                    </p>
                )}
            </div>


            <div className="w-full md:w-40 h-32 rounded-xl overflow-hidden">
                <img
                    src={item.dish_image}
                    alt={item.dish_name}
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    )
}

export default Card
