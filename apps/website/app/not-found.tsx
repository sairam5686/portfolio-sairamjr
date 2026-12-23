import Info from '@/features/home/components/info';
import { Button } from '@repo/design-system/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-8">
      <p className="font-bold text-4xl">Oops!</p>

      <Info show={['time', 'screen']} />
      <Link href="/">
      
        <Button variant="outline">Go Home</Button>
      </Link>
    </div>
  );
}
