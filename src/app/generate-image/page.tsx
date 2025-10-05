import { GenerateImageForm } from './GenerateImageForm';

export default function GenerateImagePage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-2xl animate-in fade-in duration-500">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-headline text-accent-foreground mb-4">
          Pottery Image Generator
        </h1>
        <p className="text-lg text-muted-foreground">
          Describe the pottery you want to see, and our AI will bring it to life.
        </p>
      </div>
      <GenerateImageForm />
    </div>
  );
}
