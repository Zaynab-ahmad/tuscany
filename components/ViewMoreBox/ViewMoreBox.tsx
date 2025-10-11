interface ViewMoreBoxProps {
  text: string | undefined;
}

const ViewMoreBox = ({ text }: ViewMoreBoxProps) => {
  return (
    <div className="mt-6 border border-white rounded-[50px] text-white text-[20px] font-semibold py-[14px] px-6 hover:bg-black/50 hover:border-black/50">
      {text}
    </div>
  );
};

export default ViewMoreBox;
