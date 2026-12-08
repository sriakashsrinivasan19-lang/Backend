import CategoryProducts from "./Components/CategoryProducts"
import PriceProducts from "./Components/PriceProducts"
import SearchProducts from "./Components/SearchProducts"
import SkeletonLoading from "./Components/SkeletonLoading"
import SortProducts from "./Components/SortProduct"

const App = () => {
  return (

    <>
    <SkeletonLoading/>
    <hr />
    <SearchProducts/>
    <hr />
    <SortProducts/>
    <hr />
    <CategoryProducts/>
    <hr />
    <PriceProducts/>
    </>
  )
}

export default App