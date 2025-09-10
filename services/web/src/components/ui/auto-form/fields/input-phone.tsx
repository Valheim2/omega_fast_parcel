import { FormControl, FormItem, FormMessage } from "@/components/ui/form";
import AutoFormLabel from "../common/label";
import AutoFormTooltip from "../common/tooltip";
import { AutoFormInputComponentProps } from "../types";
import { PhoneInput } from "@/components/ui/phone-input";

export default function AutoFormInputPhone({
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
        <PhoneInput className="justify-center w-full" {...fieldPropsWithoutShowLabel} />
      </FormControl>
      <FormMessage />
      <AutoFormTooltip fieldConfigItem={fieldConfigItem} />
    </FormItem>
  );
}
