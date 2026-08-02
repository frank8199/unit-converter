function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`animate-skeleton rounded-md bg-muted/60 ${className || ""}`}
      {...props}
    />
  );
}

export { Skeleton };
