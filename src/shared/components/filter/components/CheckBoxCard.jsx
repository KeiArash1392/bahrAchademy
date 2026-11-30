import tickImage from "../assets/tick.png";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const CheckBoxCard = ({
  id,
  name = undefined,
  radioName,
  setParameterId,
  parameterId,
  notRadio,
}) => {
  
  if (!name) {
    return (
      <div className="flex items-center gap-2.5 w-full">
        <Skeleton width="26px" height="26px" borderRadius="10px" />
        <div className="w-[calc(100%-26px)] rounded-md h-6.5">
          <Skeleton width="100%" height="26px" borderRadius="6px" />
        </div>
        
      </div>
    );
  }
  const isSelected = notRadio ? parameterId.includes(id) : parameterId === id;
  return (
    <div className="w-fit flex items-center gap-2.5">
      <input
        className="w-6.5 h-6.5 bg-white rounded-[10px] border border-border1 appearance-none checked:border-none checked:bg-[#008C78]"
        style={{
          backgroundImage: `url("${tickImage}")`,
          backgroundSize: "17px",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
        type={notRadio ? "checkbox" : "radio"}
        name={radioName}
        checked={isSelected}
        onClick={() => {
          notRadio
            ? setParameterId(
                parameterId.includes(id)
                  ? parameterId.filter((item) => item !== id)
                  : [...parameterId, id],
              )
            : setParameterId(isSelected ? null : id);
        }}
      />
      <h3 className="font-Estedad-VF font-regular text-[16px] text-text2">
        {name}
      </h3>
    </div>
  );
};

export default CheckBoxCard;
