const DateInput = ({ title, startDate, setStartDate, endDate, setEndDate }) => {
  return (
    <div className="w-full h-fit flex flex-col gap-2.5">
      <h3 className="font-Estedad-VF font-regular text-[16px] text-text2">
        {title}
      </h3>
      <input type="date" className="w-full h-11.5 pl-2.5 pr-3 rounded-[15px] border border-border1 font-Estedad-VF font-regular text-[16px] text-text-muted outline-none" value={startDate || endDate} onChange={(e)=>{setStartDate ? setStartDate(e.target.value) : setEndDate(e.target.value)}} />
    </div>
  );
};

export default DateInput;
