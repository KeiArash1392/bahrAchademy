import { NavLink } from "react-router";

const NavigationMenuNavLink = ({ link, tittle }) => {
  return (
    <div className="border-b border-[#FFFFFF] mt-8">
      <NavLink className="font-bold text-[32px] text-[#FCFCFC] leading-[100%] mb-1 block" to={link}>
        {tittle}
      </NavLink>
    </div>
  );
};

export default NavigationMenuNavLink;
