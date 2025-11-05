import { NavLink } from "react-router";

const NavBar = ({ feature }) => {
  return (
    <div className="grid-rows-1">
      <nav className="grid grid-cols-7 gap-4 bg-blue-950 opacity-90 rounded-b-sm">
        {feature.map((value) => (
          <NavLink
            key={value.path}
            to={value.path}
            className={({ isActive }) =>
              isActive
                ? "p-6 font-bold rounded-sm text-black bg-amber-50 "
                : "p-6 font-bold text-white hover:bg-amber-50 hover:text-black"
            }
          >
            {value.title}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default NavBar;
