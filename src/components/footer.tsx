export function AppFooter() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold font-headline text-primary">ThrowDown</h3>
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
        <p className="text-sm text-muted-foreground">A blog about blogging.</p>
      </div>
    </footer>
  );
}
