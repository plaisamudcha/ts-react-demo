type BadgeProps = {
  variant: "primary" | "success" | "warning";
  rounded?: boolean;
  label: string;
}

function Badge({variant='primary',rounded,label}:BadgeProps) {
  return (
    <span className={`badge ${variant} ${rounded}`}>
      {label}
    </span>
  )
}

export {Badge}