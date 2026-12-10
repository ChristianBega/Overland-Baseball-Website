import { InputLabel, useTheme } from "@mui/material";
import React from "react";
import { getCommonInputStyles, getCommonLabelStyles, getInputVariants, mergeStyles } from "./shared.styles";

const DateTimeField = ({ cssProps, ...props }) => {
  const theme = useTheme();
  const dateTimeStyles = mergeStyles(getCommonInputStyles(theme), getInputVariants(theme).datetime, cssProps?.input);

  const labelStyles = mergeStyles(getCommonLabelStyles(theme), {}, cssProps?.label);

  return (
    <>
      <InputLabel sx={labelStyles} htmlFor={props.name}>
        {props.label}
      </InputLabel>
      <input style={dateTimeStyles} type="datetime-local" id={props.name} {...props} />
    </>
  );
};

export default DateTimeField;
