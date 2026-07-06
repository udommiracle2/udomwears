import { IoMdCloseCircle } from 'react-icons/io';
import CartContents from '../Cart/CartContents';

const CartDrawer = ({ drawerOpen, toggleCartDrawer }) => {

    return (
        <div className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[32rem] h-full bg-(--cartBg) shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}>
            <div className="flex p-5 justify-end">
                <button onClick={toggleCartDrawer}>
                    <IoMdCloseCircle className='w-9 h-9 text-(--beige) cursor-pointer hover:text-(--hover)' />
                </button>
            </div>

            <div className='grow p-4 overflow-y-auto'>
                <h2 className='text-2xl text-center font-semibold mb-4 text-(--topbarBg)'>Your Cart</h2>
                <CartContents/>
            </div>

            <div className="p-4 bg-(--beige) text-(--cartBg) sticky bottom-0">
                <button className='btn'>Check out</button>
                <p className='text-sm text-center p-1'>Shipping, taxes and discount code calculated at checkout.</p>
            </div>
        </div>
    )
}

export default CartDrawer;