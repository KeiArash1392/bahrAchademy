import menuIcon from "./assets/3lines.png";

const MenuButton = ({onclick}) => {
  return (
    <div className="w-14 h-14 bg-surface2 rounded-full items-center justify-center hidden max-[782px]:flex" onClick={onclick}>
      <img src={menuIcon} className="w-6 h-6 dark:brightness-0"  />
    </div>
  );
};

export default MenuButton;
