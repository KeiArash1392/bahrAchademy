import { Link } from "react-router";

const FooterNavigationCard = ({ data, title }) => {
  return (
    <div className="h-85.25 w-81 bg-[#0000004D] rounded-tl-30 rounded-br-30 flex items-center flex-col">
      <h3 className="font-Estedad-VF font-bold text-[16px] text-text1 border-b pb-2.5 mt-8 border-[#008C78] w-[74%] h-fit">
        {title}
      </h3>
      <div className="flex flex-col mt-5 h-fit w-[74%] gap-3">
        {data.map((item) => (
          <Link
            className="font-Estedad-VF font-regular text-[14px] text-text1"
            to={item.to}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FooterNavigationCard;
