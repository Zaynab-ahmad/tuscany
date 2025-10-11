import Image from "next/image";

interface AutoCardProp {
  src: string;
  title: string;
  text: string;
}
const AutoCard = ({ src, title, text }: AutoCardProp) => {
  return (
    <div className="flex flex-col space-y-[20px]">
      <Image src={src} alt="Auto" width={330} height={302} objectFit="cover" className="rounded-3xl" />
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="text-lg font-normal">{text}</p>
    </div>
  );
};

export default AutoCard;
