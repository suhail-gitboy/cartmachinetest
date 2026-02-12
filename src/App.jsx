import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './layout/Nav'
import axios from 'axios'
import Card from './layout/Card'

function App() {
  const [category, switchcategory] = useState(null)
  const [name, Setname] = useState("")
  const [allcategories, setAllCategories] = useState([])
  const [allfood, Setallfoodlist] = useState([])
  const [AfterFiltered, Setafter] = useState([])
  const [count, setCount] = useState(0)
  const [cart, setCart] = useState([]);
  const [cartlength, Setlengthcart] = useState(0)


  const Getfoods = async () => {
    const res = await axios.get("https://zartek-task.vercel.app/api/resto-cafe")
    const reponse = await res.data.data[0]

    Setname(reponse.branch_name)
    Setallfoodlist(reponse.table_menu_list)
    const allcategory = reponse?.table_menu_list?.map(item => item.menu_category)
    switchcategory(allcategory[0])


    setAllCategories(allcategory)

  }
  useEffect(() => {
    Getfoods();
  }, [])



  useEffect(() => {
    const filtered = allfood.filter((item) => item.menu_category == category)
    Setafter(filtered[0]?.category_dishes)


  }, [category])

  console.log("afterfiltered", AfterFiltered);


  const addTocart = (item) => {

    setCart((prev) => {
      const existing = prev.find((data) => data.dish_name == item.dish_name)

      if (existing) {
        return prev.map((data) => data.dish_name == item.dish_name ? { dish_name: data.dish_name, quantity: data.quantity + 1 } : data)
      }

      return [...prev, { dish_name: item.dish_name, quantity: item.addonCat.length + 1 }]
    })

  }



  const remove = (item) => {

    setCart((prev) => {
      const existing = prev.find((data) => data.dish_name == item.dish_name)


      if (existing) {
        return prev.map((data) => data.dish_name == item.dish_name ? { ...data, quantity: data.quantity == 0 ? 0 : data.quantity - 1 } : data)
      }

      return prev
    })


  }
  useEffect(() => {


    console.log(allfood);

    if (!allfood?.length) return;
    const all = allfood.flatMap(item => item.category_dishes)
    const updateExisting = all
      .filter(item => item.addonCat?.length > 0)
      .map(item => ({
        dish_name: item.dish_name,
        quantity: item.addonCat.length
      }));


    if (updateExisting.length > 0) {
      setCart(prev => [...prev, ...updateExisting]);


    }

  }, [allfood]);

  useEffect(() => {
    const total = cart.length == 1 ? cart[0].quantity : cart.reduce((prev, sec) => prev + sec.quantity, 0);
    console.log("totalfff", total);

    Setlengthcart(total)

  }, [cart])
  return (
    <>
      <Nav name={name} cartlength={cartlength} setCount={setCount} count={count} allcategories={allcategories} switchcategory={switchcategory} category={category} />

      <div className='flex flex-col space-y-2 mt-25 px-4 md:px-7 py-4'>
        {
          AfterFiltered?.map((item, ind) => {
            const totalcount = cart.find((data) => data.dish_name == item.dish_name)
            const quantity = totalcount ? totalcount.quantity : 0



            return <Card item={item} addTocart={addTocart} remove={remove} count={quantity} setCount={setCount} />
          })
        }


      </div>

    </>
  )
}

export default App
