import '../App.css';
import apple from '../images/apple.png';
import orange from '../images/orange.png';
import grapes from '../images/grape.png';

//create alist of products with metadata
const products = [
  
    {id: 1, name:"Apple", price:1, was: 2.5, image: apple},
    {id: 2, name:"Orange", price:1.5, was: 3, image: orange},
    {id: 3, name:"Grapes", price:2, was: 4, image: grapes}
]

 const Productlist = ({ addToCart }) => {
    return (
        <>
            <h2 className='producttitle'> Products</h2>
            <section className='cardcontainer'>
                {
                products.map((product) => {
                    return(
                    <div className='productcard' key={product.id}>
                        <img src={product.image} alt={product.name} />
                        <p className='productname'>{product.name}
                              <s>${product.was}/lb</s>
                              <span>${product.price}/lb</span>
                            </p>
                        <button
                            type='button'
                            className='btn_addcard'
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
                        </button>

                    </div>
                    )
            })
        }
        </section>
    </>
 )
 }
 export default Productlist;