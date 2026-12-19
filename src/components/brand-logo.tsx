import { cn } from "@/lib/utils";

export const NATURALLY_ABUNDANT_LOGO_URL =
  "https://vibe.filesafe.space/1794181158723949434/attachments/557c7a11-5eea-483b-8751-ef2a53a9c90b.webp";

export interface BrandLogoBadgeProps {
  className?: string | undefined;
  imageClassName?: string | undefined;
  size?: "sm" | "md" | "lg" | undefined;
}

export interface BrandLogoProps {
  className?: string | undefined;
  imageClassName?: string | undefined;
  size?: "sm" | "md" | "lg" | undefined;
  withText?: boolean | undefined;
  textClassName?: string | undefined;
}

export function BrandLogoBadge(props: BrandLogoBadgeProps) {
  const { className, imageClassName, size = "md" } = props;
  const sizeClasses = {
    sm: "h-8 w-8 p-[2px]",
    md: "h-9 w-9 p-[2px] sm:h-10 sm:w-10",
    lg: "h-12 w-12 p-[2.5px]",
  }[size ?? "md"];

  return (
    <span
      className={cn(
        "relative flex flex-none items-center justify-center rounded-full bg-petal shadow-glow transition-transform hover:scale-105",
        sizeClasses,
        className,
      )}
    >
      <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black p-0.5">
        <img
          src={NATURALLY_ABUNDANT_LOGO_URL}
          alt="Naturally Abundant Me"
          className={cn("h-full w-full object-contain", imageClassName)}
          loading="eager"
        />
      </span>
    </span>
  );
}

export function BrandLogo(props: BrandLogoProps) {
  const { className, imageClassName, size = "md", withText = true, textClassName } = props;

  return (
    <div className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <BrandLogoBadge size={size} imageClassName={imageClassName} />
      {withText ? (
        <span
          className={cn(
            "whitespace-nowrap font-display text-sm font-semibold tracking-tight text-foreground sm:text-lg",
            textClassName,
          )}
        >
          Naturally Abundant Me
        </span>
      ) : null}
    </div>
  );
}
