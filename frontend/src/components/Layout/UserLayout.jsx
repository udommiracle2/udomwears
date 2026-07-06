// const UserLayout = () => {
//     return (
//         <div>
//             <h1 className="text-black">User Layout</h1>
//         </div>
//     )
// }

import { Outlet } from "react-router-dom";
import Footer from "../Common/Footer";
import Header from "../Common/Header";

// export default UserLayout;



const UserLayout = () => {
    return (
        <>
            <Header />
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}

export default UserLayout;