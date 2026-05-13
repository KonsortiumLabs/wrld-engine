const steps = ["Join", "Claim", "Prove", "Upload", "Earn", "Rank", "Unlock", "Return"];

export function ActionLoop() {
  return (
    <div className="loop-strip" aria-label="WRLD participation loop">
      {steps.map((step, index) => (
        <div key={step}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <strong>{step}</strong>
        </div>
      ))}
    </div>
  );
}
