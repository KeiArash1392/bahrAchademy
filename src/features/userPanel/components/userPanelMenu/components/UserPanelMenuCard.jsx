import { useLocation } from "react-router";

const UserPanelMenuCard = ({
  title,
  icon,
  path,
  selectedIcon,
  onClick,
}) => {
  const location = useLocation()
  const selected = location.pathname == path || location.pathname.startsWith(`${path}/`);
  return (
    <div
      className="w-full h-11 relative mt-3 flex items-center"
      onClick={onClick}
    >
      <div
        className={`h-11 w-2 rounded-l-lg bg-[#008C78] ${selected ? "block" : "hidden"} absolute right-0 top-0`}
      ></div>
      <div className="mr-9 w-fit h-fit flex items-center gap-3">
        <img
          src={selected ? selectedIcon : icon}
          className="h-5 w-auto dark:brightness-500"
        />
        <h3
          className={`font-Estedad-VF text-[20px] ${selected ? "font-semibold text-text2" : "text-text-muted font-regular"}`}
        >
          {title}
        </h3>
      </div>
    </div>
  );
};

export default UserPanelMenuCard;
