import { useId } from "react";

type FieldDescriptionOptions = {
  id?: string;
  hint?: string;
  error?: string;
};

/** Ids and aria wiring shared by every form field that shows a hint and an error. */
export function useFieldDescription({
  id,
  hint,
  error,
}: FieldDescriptionOptions) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const describedBy =
    [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined;

  return { fieldId, hintId, errorId, describedBy };
}
