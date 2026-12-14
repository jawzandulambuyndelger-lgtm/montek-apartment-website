"use client";

import React from "react";

type ButtonVariant = "primary" | "outline" | "dark" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gold text-soft-white hover:bg-gold-dark border border-gold hover:border-gold-dark",
  outline:
    "bg-transparent text-soft-white border border-soft-white/50 hover:border-gold hover:text-gold",
  dark: "bg-charcoal text-soft-white border border-charcoal hover:bg-charcoal-light hover:border-gold",
  ghost:
    "bg-transparent text-charcoal border border-charcoal/25 hover:border-charcoal hover:bg-charcoal hover:text-soft-white",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-xs tracking-[0.18em]",
  md: "px-7 py-3.5 text-xs tracking-[0.2em]",
  lg: "px-8 py-4 text-xs tracking-[0.22em]",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
  } = props;

  const classes = [
    "inline-flex items-center justify-center gap-2.5 font-heading font-medium uppercase transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory",
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(" ");

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      ...anchorProps
    } = props;
    void _v;
    void _s;
    void _c;
    void _ch;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    type = "button",
    ...buttonProps
  } = props as ButtonAsButton;
  void _v;
  void _s;
  void _c;
  void _ch;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
