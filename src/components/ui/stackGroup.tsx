import React from "react";

type StackGroupProps = {
  icon: React.FunctionComponent<
    React.SVGProps<SVGSVGElement> & {
      title?: string;
      titleId?: string;
      desc?: string;
      descId?: string;
    }
  >;
  label: string;
  className?: string;
};
const StackGroup = ({
  icon: IconComponent,
  label,
  className,
}: StackGroupProps) => {
  return (
    <div
      className={`flex flex-col lg:w-fit items-center  gap-4 ${className || ""}`}
    >
      <span>
        <IconComponent />
      </span>
      <p>{label}</p>
    </div>
  );
};

export default StackGroup;
