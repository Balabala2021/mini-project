import React from "react";
import { fontSize, fontFamily, fontWeight } from "./typography";

const CustomText = ({
  as: Tag = "p",
  size = "base",
  weight = "normal",
  family = "primary",
  lineHeight = "normal",
  letterSpacing = "normal",
  children,
  style = {},
  ...props // 👈 IMPORTANT
}) => {
  return (
    <Tag
      style={{
        fontSize: fontSize[size],
        fontFamily: fontFamily[family],
        fontWeight: fontWeight[weight],
        lineHeight,
        letterSpacing,
        ...style,
      }}
      {...props} // 👈 onClick, className, etc
    >
      {children}
    </Tag>
  );
};

export default CustomText;
