import type { ComponentPropsWithoutRef } from "react";
import { goToSection } from "./navigation";

interface Props extends ComponentPropsWithoutRef<"button"> {
  to: string;
}

/** Lleva a una parte de la página sin cambiar la dirección. */
export const SectionLink = ({ to, onClick, ...props }: Props) => (
  <button type="button" onClick={(e) => { onClick?.(e); goToSection(to); }} {...props} />
);
