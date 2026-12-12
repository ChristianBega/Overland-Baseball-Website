import { InputLabel, useTheme } from "@mui/material";
import React from "react";
import { getCommonInputStyles, getCommonLabelStyles, getInputVariants, mergeStyles } from "./shared.styles";

const DateInputField = ({ cssProps, ...props }) => {
  const theme = useTheme();
  const inputStyles = mergeStyles(getCommonInputStyles(theme), getInputVariants(theme).date, cssProps?.input);

  const labelStyles = mergeStyles(getCommonLabelStyles(theme), {}, cssProps?.label);

  return (
    <>
      <InputLabel sx={labelStyles} htmlFor={props.name}>
        {props.label}
      </InputLabel>
      <input style={inputStyles} type="date" id={props.name} {...props} />
    </>
  );
};

export default DateInputField;
