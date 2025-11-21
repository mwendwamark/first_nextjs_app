import React from "react";

const Navbar = () => {
  return (
    <>
      <nav className="flex justify-between py-10 px-20">
        <div>
          <a href="/">{"<dev_nthei/>"}</a>
        </div>
        <div>
            <ul className="flex gap-4">
                <li className="">Home</li>
                <li className="">About</li>
                <li className="">Projects</li>
                <li className="">Testimonials</li>
            </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
