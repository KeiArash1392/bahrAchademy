import PrimaryButton from "../../PrimaryButton.jsx";


const AddComment = ({ title, setTitle, describe, setDescribe,sending, sendComment }) => {
  
  return (
    <div className="mt-7">
      <div>
        <h3 className="font-Estedad-VF font-bold text-[16px] text-text2">
          عنوان دیدگاه
        </h3>
        <input
          className="mt-5 pr-4 font-Estedad-VF text-text2 font-regular text-[16px] placeholder:text-text-muted w-full h-15 outline-none rounded-[25px] bg-background"
          type="text"
          placeholder="عنوان دیدگاه خود را بنویسید"
          onChange={(event) => setTitle(event.target.value)}
          value={title}
        />
      </div>
      <div>
        <h3 className="font-Estedad-VF font-bold text-[16px] text-text2 mt-6">
          متن دیدگاه
        </h3>
        <textarea
          className="mt-5 pr-4 pt-4 font-Estedad-VF resize-none font-regular text-[16px] placeholder:text-text-muted w-full h-51 outline-none rounded-[25px] bg-background text-text2"
          type="text"
          placeholder="متن دیدگاه خود را بنویسید"
          value={describe}
          onChange={(event) => setDescribe(event.target.value)}
        />
      </div>
      <PrimaryButton
        width={"100%"}
        height={"60px"}
        rounded={100}
        fontWidth={700}
        type={"submit"}
        disabled={sending}
        innerHtml={sending ? "در حال ارسال..." : "ارسال نظر"}
        marginTop={"30px"}
        submitFunction={sendComment}
      />
    </div>
  );
};

export default AddComment;
