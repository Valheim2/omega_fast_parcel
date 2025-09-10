import { FormControl, FormItem, FormMessage } from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import AutoFormLabel from "../common/label";
import AutoFormTooltip from "../common/tooltip";
import { AutoFormInputComponentProps } from "../types";

export default function AutoFormInputOPT({
  label,
  isRequired,
  fieldConfigItem,
  fieldProps,
}: AutoFormInputComponentProps) {
  const { showLabel: _showLabel, required, type, ...fieldPropsWithoutShowLabel } = fieldProps;
  const showLabel = _showLabel === undefined ? true : _showLabel;

  return (
    <FormItem className="flex w-full flex-col justify-start">
      {showLabel && (
        <AutoFormLabel
          label={fieldConfigItem?.label || label}
          isRequired={isRequired}
        />
      )}
      <FormControl>
        <InputOTP className="justify-center w-full" maxLength={6} {...fieldPropsWithoutShowLabel}>
          <InputOTPGroup className="justify-center justify-between w-full">
            <InputOTPSlot className="h-10 w-10 border!" index={0} />
            <InputOTPSlot className="h-10 w-10 border!" index={1} />
            <InputOTPSlot className="h-10 w-10 border!" index={2} />
            <InputOTPSlot className="h-10 w-10 border!" index={3} />
            <InputOTPSlot className="h-10 w-10 border!" index={4} />
            <InputOTPSlot className="h-10 w-10 border!" index={5} />
          </InputOTPGroup>
        </InputOTP>
      </FormControl>
      <FormMessage />
      <AutoFormTooltip fieldConfigItem={fieldConfigItem} />
    </FormItem>
  );
}
