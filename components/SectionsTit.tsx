
interface TitleProps {
  title?: string;
}

const SectionsTit = ({ title }: TitleProps) => {
  return <h3 className="text-foreground font-extrabold text-[32px]">{title}</h3>;
};

export default SectionsTit
