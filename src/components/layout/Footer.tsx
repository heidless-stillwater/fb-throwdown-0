export function Footer() {
  return (
    <footer className="bg-muted/50">
      <div className="container py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Clay Chronicles. All rights reserved.
      </div>
    </footer>
  );
}
