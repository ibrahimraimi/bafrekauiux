import { NavLink } from "react-router-dom";

const NavBtn = ({ title, to }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${
          isActive ? "bg-white" : "bg-transparent"
        } w-[88px] h-[40px] lg:w-[96px] text-center rounded-full flex items-center justify-center transition-colors duration-300`
      }
    >
      {title}
    </NavLink>
  );
};

const Navbar = () => {
  const buttons = [
    { title: "Home", to: "/" },
    { title: "About", to: "/about" },
    { title: "Contact", to: "/contact" },
  ];

  return (
    <nav className="flex fixed translate-x-[-50%] left-[50%] mx-auto top-5 py-1 px-1 z-50 bg-[#e8e5e480]/50 backdrop-blur-lg  rounded-full text-[14px] max-w-[280px] lg:max-w-[300px] gap-[4px] lg:top-8">
      {buttons.map((button, index) => (
        <NavBtn key={index} title={button.title} to={button.to} />
      ))}
    </nav>
  );
};

export default Navbar;
