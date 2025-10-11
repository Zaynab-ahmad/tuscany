
interface contactUsProp {
    title: string;
    text:string;
    buttonText: string;
}
const ContactUsBox = ({ title, text, buttonText }: contactUsProp) => {
  return (
    <div className="flex flex-col justify-self-center items-center text-center space-y-8 bg-white/30 rounded-3xl p-[30px] lg:max-w-[569px] max-w-[369px]">
      <h3 className="text-[32px] font-extrabold">{title}</h3>
      <p className="text-lg font-normal">{text}</p>

      <button className="bg-myOrange hover:bg-myOrange/80 text-white rounded-[50px] px-12 py-[10px] w-fit transition-colors">
        {buttonText}
      </button>
    </div>
  );
};

export default ContactUsBox
