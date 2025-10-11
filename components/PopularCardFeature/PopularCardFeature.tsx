import Image from "next/image"
interface PopularCardFeatureProp {
  src: string;
  txt: string
}
const PopularCardFeature = ({ src, txt }: PopularCardFeatureProp) => {
  return (
    <div className="flex gap-4">
      <Image src={src} alt="icon" width={24} height={24} />
      <p>{txt}</p>
    </div>
  );
};

export default PopularCardFeature
