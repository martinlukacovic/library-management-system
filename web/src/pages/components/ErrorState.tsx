import { Alert, Button } from "@mui/material";

type Props = { message?: string; onRetry?: () => void };

function ErrorState({
  message = "Nepodarilo sa načítať dáta",
  onRetry,
}: Props) {
  return (
    <Alert
      severity="error"
      action={
        onRetry && (
          <Button color="inherit" size="small" onClick={onRetry}>
            Skúsiť znova
          </Button>
        )
      }
    >
      {message}
    </Alert>
  );
}

export default ErrorState;
