
// import React from "react";
// import Logo from "../../../Components/Logo/Logo";
// import { NavLink } from "react-router";

// const Navbar = () => {


//   const navLinks = (
//   <>
//     <NavLink
//       to="/"
//       className={({ isActive }) =>
//         isActive
//           ? "text-primary font-bold border-b-2 border-primary px-3"
//           : "px-3 hover:text-primary"
//       }
//     >
//       Home
//     </NavLink>

//     <NavLink
//       to="/about"
//       className={({ isActive }) =>
//         isActive
//           ? "text-primary font-bold border-b-2 border-primary px-3"
//           : "px-3 hover:text-primary"
//       }
//     >
//       About
//     </NavLink>

//     <NavLink
//       to="/contact"
//       className={({ isActive }) =>
//         isActive
//           ? "text-primary font-bold border-b-2 border-primary px-3"
//           : "px-3 hover:text-primary"
//       }
//     >
//       Contact
//     </NavLink>

//     <NavLink
//       to="/buses"
//       className={({ isActive }) =>
//         isActive
//           ? "text-primary font-bold border-b-2 border-primary px-3"
//           : "px-3 hover:text-primary"
//       }
//     >
//       Buses
//     </NavLink>
//   </>
// );


//   return (
//     <div>
//       <div className="navbar border bg-base-100 shadow-sm">
//         <div className="navbar-start">

//           <div className="lg:block md:block sm:hidden">
//             {/* logo section */}
//               <Logo></Logo>
//           </div>
         
//             {/* NavLink section */}

//             <div className="navbar-center hidden lg:flex">
//   <div className="flex gap-6">
//     {navLinks}
//   </div>
// </div><div className="navbar-center hidden lg:flex">
//   <div className="flex gap-6">
//     {navLinks}
//   </div>
// </div>
          

//           <div className="dropdown lg:hidden md:hidden sm:block ">
//             <div
//               tabIndex={0}
//               role="button"
//               className="btn btn-ghost btn-circle"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 {" "}
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M4 6h16M4 12h16M4 18h7"
//                 />{" "}
//               </svg>
//             </div>
//             <ul
//               tabIndex="-1"
//               className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
//             >
//               <li>
//                 <a>Homepage</a>
//               </li>
//               <li>
//                 <a>Portfolio</a>
//               </li>
//               <li>
//                 <a>About</a>
//               </li>
//             </ul>
//           </div>
//         </div>
//         <div className="navbar-center">
//           <div className="md:hidden lg:hidden">
//             {/* logo for sm device */}

//             <Logo></Logo>
//           </div>
//         </div>
//         <div className="navbar-end border w-10">
//           <button className="btn btn-ghost btn-circle">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-5 w-5"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               {" "}
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               />{" "}
//             </svg>
//           </button>
//           <button className="btn btn-ghost btn-circle">
//             <div className="indicator">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 {" "}
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
//                 />{" "}
//               </svg>
//               <span className="badge badge-xs badge-primary indicator-item"></span>
//             </div>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React from "react";
import Logo from "../../../Components/Logo/Logo";
import { NavLink } from "react-router";

const Navbar = () => {
  // কমন নবলিংকস যা ডেক্সটপ ও মোবাইল উভয় জায়গাতেই সুন্দর দেখাবে
  const navLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-bold border-b-2 border-primary px-3 py-1"
            : "px-3 py-1 hover:text-primary transition-all"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-bold border-b-2 border-primary px-3 py-1"
            : "px-3 py-1 hover:text-primary transition-all"
        }
      >
        About
      </NavLink>

      <NavLink
        to="tracking"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-bold border-b-2 border-primary px-3 py-1"
            : "px-3 py-1 hover:text-primary transition-all"
        }
      >
        Tracking Bus
      </NavLink>

      <NavLink
        to="/buses"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-bold border-b-2 border-primary px-3 py-1"
            : "px-3 py-1 hover:text-primary transition-all"
        }
      >
        Buses
      </NavLink>
    </>
  );

  return (
    <div className="w-full">
      <div className="navbar bg-base-100 shadow-sm border-b px-4 lg:px-8">
        
        {/* Navbar Start: মোবাইল ড্রপডাউন এবং ডেক্সটপ লোগো */}
        <div className="navbar-start">
          {/* মোবাইল ডিভাইসের জন্য হ্যামবার্গার মেনু */}
          <div className="dropdown lg:hidden mr-2">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-4 shadow gap-3 font-medium"
            >
              {/* মোবাইলেও আপনার আসল লিঙ্কগুলোই কাজ করবে */}
              {navLinks}
            </ul>
          </div>

          {/* বড় স্ক্রিনের লোগো (Tablet & Desktop) */}
          <div className="hidden md:block">
            <Logo />
          </div>
        </div>

        {/* Navbar Center: ডেক্সটপ নবলিঙ্কস এবং মোবাইল লোগো */}
        <div className="navbar-center">
          {/* ডেক্সটপ এর জন্য মেনু লিঙ্ক */}
          <div className="hidden lg:flex gap-6 font-medium">
            {navLinks}
          </div>

          {/* শুধুমাত্র মোবাইল স্ক্রিনের জন্য লোগো */}
          <div className="md:hidden">
            <Logo />
          </div>
        </div>

        {/* Navbar End: সার্চ ও নোটিফিকেশন আইকন */}
        <div className="navbar-end gap-2">
          {/* সার্চ বাটন */}
          <button className="btn btn-ghost btn-circle btn-sm md:btn-md">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          
          {/* নোটিফিকেশন বাটন */}
          <button className="btn btn-ghost btn-circle btn-sm md:btn-md">
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              <span className="badge badge-xs badge-primary indicator-item"></span>
            </div>
          </button>
        </div>

      </div>
    </div>
  );
};

export default Navbar;